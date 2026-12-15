"""Single-process WebRTC rendezvous. Shared content travels over browser data channels."""
import asyncio
import base64
import ipaddress
import hmac
import json
import os
import secrets
import time
from collections import deque
from pathlib import Path
from urllib.parse import urlsplit

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.staticfiles import StaticFiles

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
rooms = {}
peer_rooms = {}
failures = {}
secret = (os.getenv("RELAY_COOKIE_SECRET") or secrets.token_hex(32)).encode()
reserved = {}


def device(request, response):
    now = int(time.time())
    for code in list(reserved):
        if reserved[code][1] <= now and code not in rooms:
            del reserved[code]
    identity = read_cookie(request)
    if not identity:
        identity = (new_code(), secrets.token_hex(24))
    code, token = identity
    expiry = now + 2592000
    reserved[code] = (token, expiry)
    body = f"{code}.{token}.{expiry}"
    signature = hmac.digest(secret, body.encode(), "sha256").hex()
    response.set_cookie("relay_device", body+"."+signature, max_age=2592000,
                        httponly=True, secure=bool(os.getenv("RENDER")) or request.url.scheme=="https", samesite="lax")


def read_cookie(request):
    parts = request.cookies.get("relay_device", "").split(".")
    if len(parts) != 4:
        return None
    code, token, expiry, sig = parts
    expected = hmac.digest(secret, ".".join(parts[:3]).encode(), "sha256").hex()
    if not hmac.compare_digest(sig.encode(), expected.encode()) or int(expiry) <= time.time():
        return None
    if reserved.get(code, (token,))[0] != token:
        return None
    return code, token



@app.middleware('http')
async def headers(request, call_next):
    response = await call_next(request)
    if request.url.path in ('/', '/index.html'):
        device(request, response)
    response.headers.update({
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
        'Content-Security-Policy': "default-src 'self'; img-src 'self' blob:; style-src 'self' 'unsafe-inline'; connect-src 'self' wss: ws:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    })
    return response


@app.get('/health')
def health():
    return {'ok': True}


async def send(ws, message):
    try:
        await asyncio.wait_for(ws.send_json(message), 5)
    except (WebSocketDisconnect, OSError, RuntimeError, asyncio.TimeoutError):
        pass


def throttled(ip):
    now = time.monotonic()
    attempts = failures.setdefault(ip, deque())
    while attempts and attempts[0] < now - 60:
        attempts.popleft()
    if len(attempts) >= 8:
        return True
    attempts.append(now)
    if len(failures) > 10000:
        for key in [key for key, values in failures.items() if not values or values[-1] < now - 60]:
            failures.pop(key, None)
    return False


def new_code():
    while True:
        code = f'{secrets.randbelow(1_000_000):06d}'
        if code not in rooms and code not in reserved:
            return code


def local_group(ws):
    # Render appends the connecting address at the trusted edge.
    address = ws.client.host if ws.client else ""
    if os.getenv("RENDER"):
        address = ws.headers.get("x-forwarded-for", "").split(",")[-1].strip()
    ip = ipaddress.ip_address(address)
    if ip.version == 6 and ip.ipv4_mapped:
        ip = ip.ipv4_mapped
    if os.getenv("RENDER") and not ip.is_global:
        raise ValueError("Missing public client address")
    if ip.is_loopback or ip.is_private:
        return "lan:direct"
    network = str(ipaddress.ip_network((ip, 64), strict=False)) if ip.version == 6 else str(ip)
    return "lan:" + hmac.digest(secret, network.encode(), "sha256").hex()


async def announce(room, uid, target):
    await send(room['peers'][uid], dict(kind="nearby", uid=target))


async def configure_ice(room, ids):
    # Optional coturn REST credentials. Never send the static secret to browsers.
    key = os.getenv("TURN_SHARED_SECRET")
    urls = [url.strip() for url in os.getenv("TURN_URLS", "").split(",")
            if url.strip().startswith(("turn:", "turns:"))]
    if not key or not urls:
        return
    for ident in ids:
        client = room["peers"].get(ident)
        if client is None:
            continue
        user = f"{int(time.time()) + 3600}:{ident}"
        digest = hmac.digest(key.encode(), user.encode(), "sha1")
        await send(client, dict(kind="iceConfig", urls=urls, username=user,
                                 credential=base64.b64encode(digest).decode()))


@app.websocket('/live')
async def live(ws: WebSocket):
    origin = urlsplit(ws.headers.get('origin', ''))
    if origin.netloc != ws.headers.get('host') or (os.getenv('RENDER') and origin.scheme != 'https'):
        return await ws.close()
    await ws.accept()
    ip = ws.client.host if ws.client else 'unknown'
    uid = secrets.token_hex(12)
    room_code = None
    try:
        request = await asyncio.wait_for(ws.receive_json(), 10)
        if not isinstance(request, dict):
            return await ws.close(code=4401)
        if request.get('action') == 'local':
            if request.get('version') != 2:
                return await ws.close(code=4410)
            try:
                group = local_group(ws)
            except ValueError:
                return await ws.close(code=4410)
            if group not in rooms and len(rooms) >= 500:
                return await ws.close(code=4408)
            room = rooms.setdefault(group, {'hosts': set(), 'peers': {}, 'approval': set()})
            if len(room['peers']) >= 8:
                return await ws.close(code=4408)
            room_code = group
            others = list(room['peers'])
            room['hosts'].add(uid)
            room['peers'][uid] = ws
            peer_rooms[uid] = group
            await ws.send_json(dict(kind='welcome', uid=uid, code=None, others=[], nearby=others))
            for other in others:
                if other in room['peers']:
                    await announce(room, other, uid)
        elif request.get('action') == 'create':
            if len(rooms) >= 500:
                return await ws.close(code=4408)
            identity = read_cookie(ws)
            room_code = identity[0] if identity else new_code()
            if room_code in rooms:
                room = rooms[room_code]
                if not identity or room.get("token") != identity[1]:
                    room_code = None
                    return await ws.close(code=4401)
                if len(room["peers"]) >= 8:
                    room_code = None
                    return await ws.close(code=4408)
                others = list(room["peers"])
                room["hosts"].add(uid)
                room["peers"][uid] = ws
                peer_rooms[uid] = room_code
                await configure_ice(room, [uid, *others])
                await ws.send_json(dict(kind='welcome',uid=uid,code=room_code,others=others))
                await asyncio.gather(*(send(room["peers"][key],dict(kind="joined",uid=uid)) for key in others if key in room["peers"]))
            else:
                rooms[room_code] = {'hosts': {uid}, 'token': identity[1] if identity else None, 'peers': {uid: ws}}
                peer_rooms[uid] = room_code
                await ws.send_json(dict(kind='welcome', uid=uid, code=room_code, others=[]))
        elif request.get('action') == 'join':
            if throttled(ip):
                return await ws.close(code=4429)
            supplied = request.get('code', '')
            if not isinstance(supplied, str) or len(supplied) != 6 or not supplied.isdigit():
                return await ws.close(code=4401)
            room = rooms.get(supplied)
            if not room:
                return await ws.close(code=4401)
            if len(room['peers']) >= 8:
                return await ws.close(code=4408)
            room_code = supplied
            others = list(room['peers'])
            room['peers'][uid] = ws
            peer_rooms[uid] = room_code
            await configure_ice(room, [uid, *others])
            await ws.send_json(dict(kind='welcome', uid=uid, code=None, others=others))
            await asyncio.gather(*(send(peer,dict(kind='joined',uid=uid)) for peer in room['peers'].values() if peer is not ws))
        else:
            return await ws.close(code=4401)

        while True:
            message = await ws.receive_json()
            if not isinstance(message, dict):
                break
            room = rooms.get(room_code)
            if not room or uid not in room['peers']:
                break
            kind = message.get('kind')
            target = message.get('target')
            if not isinstance(target, str) or target == uid or target not in room['peers']:
                continue
            if room_code.startswith("lan:"):
                approved = room["approval"]
                if kind == "approve":
                    if (uid, target) in approved:
                        continue
                    approved.add((uid, target))
                    if (target, uid) in approved:
                        first, second = sorted((uid, target))
                        await configure_ice(room, [first, second])
                        await send(room["peers"][first], dict(kind="paired", uid=second))
                    else:
                        await send(room["peers"][target], dict(kind="request", uid=uid))
                    continue
                if (uid, target) not in approved or (target, uid) not in approved:
                    continue
                if kind == "ice":
                    candidate = message.get("candidate")
                    if isinstance(candidate, str) and candidate.startswith("candidate:") and len(candidate) < 2048:
                        await send(room["peers"][target], dict(kind="ice", uid=uid, candidate=candidate))
                    continue
            sdp = message.get('sdp')
            if (kind in ('offer','answer') and isinstance(target,str) and target in room['peers']
                    and isinstance(sdp,str) and len(sdp)<60000 and sdp.startswith('v=0')
                    and 'm=application' in sdp and 'm=audio' not in sdp and 'm=video' not in sdp):
                await send(room['peers'][target],dict(kind=kind,uid=uid,sdp=sdp))
    except (WebSocketDisconnect, asyncio.TimeoutError, json.JSONDecodeError, KeyError):
        pass
    finally:
        room_code = peer_rooms.pop(uid, room_code)
        room = rooms.get(room_code) if room_code else None
        if room:
            room['hosts'].discard(uid)
            if 'approval' in room:
                room['approval'] = {pair for pair in room['approval'] if uid not in pair}
        if room and not room['hosts']:
            rooms.pop(room_code, None)
            remaining = list(room['peers'].values())
            for peer in remaining:
                if peer is not ws:
                    await send(peer,dict(kind='room_closed'))
                    try:
                        await peer.close(code=4404)
                    except (WebSocketDisconnect, RuntimeError):
                        pass
                if peer is not ws:
                    peer_rooms.pop(next((key for key,value in room['peers'].items() if value is peer),''),None)
        elif room and room['peers'].pop(uid,None):
            await asyncio.gather(*(send(peer,dict(kind='left',uid=uid)) for peer in room['peers'].values()))
            if not room['peers']:
                rooms.pop(room_code,None)


app.mount('/',StaticFiles(directory=Path(__file__).parent/'public',html=True))
