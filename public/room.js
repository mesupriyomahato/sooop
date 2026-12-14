import icons, {beam} from './icons.js'

const el = id => document.getElementById(id)
const note = el('note')
const login = el('login')
const drop = el('drop')
const picker = el('picker')
const peers = new Map()
const offers = new Map()
const limit = 2_000_000_000
const memoryLimit = 100 * 1024 * 1024
const previewLimit = 20 * 1024 * 1024
const transferWindow = 512 * 1024
const textLimit = 1_000_000
const legacyTextLimit = 12_000
const textEncoder = new TextEncoder()
const extensions = new Map(Object.entries({
  'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif',
  'image/avif': 'avif', 'image/bmp': 'bmp', 'image/heic': 'heic', 'image/heif': 'heif',
  'image/svg+xml': 'svg', 'image/tiff': 'tiff', 'image/x-icon': 'ico',
  'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov',
  'video/x-matroska': 'mkv', 'video/x-msvideo': 'avi', 'video/mpeg': 'mpeg',
  'video/ogg': 'ogv', 'video/3gpp': '3gp', 'video/x-m4v': 'm4v',
  'audio/mpeg': 'mp3', 'audio/mp4': 'm4a', 'audio/wav': 'wav', 'audio/ogg': 'ogg',
  'audio/flac': 'flac', 'application/pdf': 'pdf', 'application/zip': 'zip',
  'application/json': 'json', 'text/plain': 'txt', 'text/csv': 'csv',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx'
}))

function downloadName(file) {
  const name = file.name.replace(/[\\/<>:"|?*\u0000-\u001f]/g, '_').trim().replace(/[. ]+$/, '') || 'relay-file'
  if (name.lastIndexOf('.') > 0) return name
  const type = typeof file.type === 'string' ? file.type.toLowerCase().split(';')[0].trim() : ''
  return name + '.' + (extensions.get(type) || 'bin')
}
const imageTypes = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif', 'image/bmp'])
const canSaveToDisk = typeof window.showSaveFilePicker === 'function'
const previewURLs = new Set()
const adjectives = ['Amber','Brisk','Clever','Cosmic','Gentle','Golden','Happy','Indigo','Jolly','Lucky','Mellow','Misty','Nimble','Pixel','Quiet','Rapid','Silver','Sunny','Velvet','Witty']
const nouns = ['Badger','Comet','Dolphin','Falcon','Fox','Heron','Jaguar','Kestrel','Koala','Lynx','Maple','Otter','Panda','Robin','Sparrow','Tiger','Willow','Wren','Yak','Zephyr']
const randomDeviceName = () => adjectives[Math.random()*adjectives.length|0]+' '+nouns[Math.random()*nouns.length|0]
let deviceName = randomDeviceName()
try { deviceName = localStorage.getItem('relay-device-name') || deviceName; localStorage.setItem('relay-device-name',deviceName) } catch {}
let socket
let uid
let roomCode
let revision = 0
let author = ''
let dirty = false
let pending
let timer
let debounce
let receiving

// Adapted for Relay from Bencho One-time code and Toast stack (MIT).
const field = el('roomInput')
function digits(){
  field.value = field.value.replace(/[^0-9]/g,'').slice(0,6)
  document.querySelectorAll('.otp span').forEach((slot,i)=>{
    slot.textContent = field.value[i] || ''
    slot.classList.toggle('active',i===Math.min(5,field.selectionStart))
  })
}
field.oninput = field.onselect = field.onkeyup = field.onclick = digits
field.onpaste = event=>{
  event.preventDefault()
  field.value = event.clipboardData.getData('text').replace(/[^0-9]/g,'').slice(0,6)
  digits()
}
function notify(message){
  const stack=el('toast')
  const host=document.querySelector('dialog[open]') || document.body
  if(stack.parentNode!==host)host.append(stack)
  const item=document.createElement('button')
  item.textContent=message
  item.setAttribute('aria-label','Dismiss · '+message)
  stack.prepend(item)
  if(stack.childElementCount>3)stack.lastChild.remove()
  const arrange=()=>Array.from(stack.children).forEach((node,i)=>node.style.setProperty('--i',i))
  arrange()
  item.onclick=()=>{item.remove();arrange()}
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    item.animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:230})
  function expire(){
    if(!item.isConnected)return
    if(stack.matches(':hover,:focus-within'))return setTimeout(expire,600)
    item.onclick()
  }
  setTimeout(expire,4400)
}
for(const dialog of document.querySelectorAll('dialog'))dialog.addEventListener('close',()=>{
  if(dialog.contains(el('toast')))document.body.append(el('toast'))
})
let joining=false
function status() {
  const all=[...peers.values()]
  const open=all.filter(p=>p.channel?.readyState==='open')
  const busy=joining || all.some(p=>!p.failed && !open.includes(p))
  if(busy && login.open)login.close()
  const circle=el('connect')
  const label=busy?'Connecting':open.length?'Disconnect':'Connect'
  if(el('status').textContent!==label){
    el('status').textContent=label
    beam(busy)
  }
  circle.classList.toggle('live',!!open.length && !busy)
  circle.title=open.map(p=>p.name).filter(Boolean).join(', ')
  if(!busy && !open.length && all.some(p=>p.failed) && socket){
    setTimeout(()=>{
      if([...peers.values()].some(p=>p.failed) && ![...peers.values()].some(p=>p.channel?.readyState==='open')){
        notify('Could not connect. Try again.')
        connect('create')
      }
    },0)
  }
}
function count(){
  const ring=el('count')
  ring.setAttribute('aria-valuenow',note.value.length)
  ring.title=note.value.length.toLocaleString()+' / '+textLimit.toLocaleString()
  ring.classList.toggle('idle',!note.value.length)
  ring.style.setProperty('--value',100*note.value.length/textLimit+'%')
}

function send(peer, message) {
  if (peer.channel?.readyState !== 'open') return
  try { peer.channel.send(JSON.stringify(message)) } catch {
    peer.channel.close()
  }
}

function broadcast(message) {
  peers.forEach(peer => send(peer, message))
}

function textState() {
  return { kind: 'text', revision, author, value: note.value }
}

async function sendText(peer, state) {
  peer.nextText = state
  if (peer.sendingText) return
  if (!peer.chunkedText) {
    const legacy = JSON.stringify(state)
    const max = peer.pc.sctp?.maxMessageSize || 65536
    if (state.value.length <= legacyTextLimit && textEncoder.encode(legacy).length <= max) {
      send(peer, state)
    }
    return
  }
  peer.sendingText = true
  try {
    while (peer.nextText && peer.channel?.readyState === 'open') {
      const { revision, author, value } = peer.nextText
      peer.nextText = null
      if (!author) continue
      const max = peer.pc.sctp?.maxMessageSize || 65536
      // JSON may escape a UTF-16 code unit as six ASCII bytes.
      const partSize = Math.max(1, Math.min(2000, Math.floor((max - 256) / 6)))
      for (let offset = 0; offset < value.length || offset === 0; offset += partSize) {
        const deadline = performance.now() + 45_000
        while (peer.channel.readyState === 'open' && peer.channel.bufferedAmount > transferWindow) {
          if (performance.now() > deadline) throw new Error('Text sync timed out')
          await new Promise(resolve => setTimeout(resolve, 20))
        }
        if (peer.nextText || peer.channel.readyState !== 'open') break
        send(peer, {
          kind: 'text-part', author, revision, offset, length: value.length,
          value: value.slice(offset, offset + partSize)
        })
      }
    }
  } catch {
    if (peers.has(peer.id)) notify('Text sync stalled. Reconnect to sync again.')
  } finally {
    peer.sendingText = false
  }
}

function receiveTextPart(peer, part) {
  if (!validTextVersion(part) || !Number.isInteger(part.offset) || !Number.isInteger(part.length) ||
      part.length < 0 || part.length > textLimit || typeof part.value !== 'string' ||
      part.value.length > 2000 || (!part.value && part.length !== 0)) return
  if (part.offset === 0) {
    peer.incomingText = { author: part.author, revision: part.revision, length: part.length, received: 0, parts: [] }
  }
  const incoming = peer.incomingText
  if (!incoming || part.revision !== incoming.revision || part.author !== incoming.author ||
      part.length !== incoming.length || part.offset !== incoming.received ||
      incoming.received + part.value.length > incoming.length) return
  incoming.parts.push(part.value)
  incoming.received += part.value.length
  if (incoming.received === incoming.length) {
    peer.incomingText = null
    receiveText({ revision: incoming.revision, author: incoming.author, value: incoming.parts.join('') })
  }
}

function validTextVersion(message) {
  return typeof message.author === 'string' && /^[a-f0-9]{24}$/.test(message.author) &&
    Number.isSafeInteger(message.revision) && message.revision > 0 && message.revision < Number.MAX_SAFE_INTEGER
}

function receiveText(message) {
  if (!validTextVersion(message) || !newer(message, pending || textState())) return
  if (dirty && note.value !== message.value) {
    clearTimeout(debounce)
    pending = message
    el('conflict').hidden = false
  } else {
    apply(message)
  }
}

function publish() {
  clearTimeout(debounce)
  revision = Math.max(revision, pending?.revision || 0) + 1
  author = uid
  dirty = false
  pending = null
  el('conflict').hidden = true
  const state = textState()
  peers.forEach(peer => sendText(peer, state))
}

function apply(message) {
  clearTimeout(debounce)
  dirty = false
  pending = null
  el('conflict').hidden = true
  note.value = message.value
  revision = message.revision
  author = message.author
  count()
}

function newer(a, b) {
  return a.revision > b.revision || (a.revision === b.revision && a.author > b.author)
}

note.oninput = () => {
  dirty = true
  count()
  clearTimeout(debounce)
  if (uid && !pending) debounce = setTimeout(publish, 300)
}

el('keep').onclick = publish
el('load').onclick = () => apply(pending)
el('clear').onclick = () => {
  if (confirm('Clear text for everyone connected?')) {
    note.value = ''
    count()
    publish()
  }
}

function list() {
  return { kind: 'files', files: [...offers].map(([id, file]) => ({ id, name: downloadName(file), size: file.size, type: file.type })) }
}

function render() {
  const box = el('files')
  box.replaceChildren()
  for (const url of previewURLs) URL.revokeObjectURL(url)
  previewURLs.clear()

  function row(peer,file){
    if(peer?.hiddenFiles?.has(file.id))return
    const item=document.createElement('div')
    item.className='file'+(peer?'':' local')
    item.fileId=file.id
    item.source=peer
    const image=imageTypes.has(file.type)&&file.size<=previewLimit
    const thumb=document.createElement(image?'button':'span')
    thumb.className='thumb'
    thumb.innerHTML=icons[image?'image':'file']
    if(image && peer){
      thumb.title='Preview image'
      thumb.onclick=()=>startTransfer(peer,file,true)
    }else if(image){
      const blob=offers.get(file.id)
      const img=new Image()
      img.src=URL.createObjectURL(blob)
      previewURLs.add(img.src)
      img.alt=''
      thumb.replaceChildren(img)
      thumb.title='Copy image'
      thumb.onclick=()=>copyImage(()=>toPNG(blob))
    }
    const name=document.createElement('strong')
    name.textContent=file.name
    name.title=file.name+' · '+Math.ceil(file.size/1024)+' KB · '+(peer?.name||deviceName)
    const stop=document.createElement('button')
    stop.className='stop'
    stop.innerHTML=icons.stop
    stop.title=peer?'Cancel transfer or dismiss':'Stop sharing'
    stop.onclick=()=>{
      if(peer && receiving?.peer===peer && receiving.file.id===file.id)return abortTransfer('Transfer cancelled')
      if(peer)(peer.hiddenFiles??=new Set()).add(file.id)
      else{offers.delete(file.id);broadcast(list())}
      render()
    }
    item.append(thumb,name,stop)
    if(peer){
      const save=document.createElement('button')
      save.innerHTML=icons.download
      save.title='Download'
      save.onclick=()=>startTransfer(peer,file)
      item.append(save)
    }
    item.append(document.createElement('i'))
    box.append(item)
  }
  list().files.forEach(file=>row(null,file))
  peers.forEach(peer=>peer.files.forEach(file=>row(peer,file)))
  updateSendProgress()
}
let sendProgressFrame
function updateSendProgress(){
  if(sendProgressFrame!==undefined)return
  sendProgressFrame=requestAnimationFrame(()=>{
    sendProgressFrame=undefined
    const outgoing=new Map()
    for(const peer of peers.values()){
      const t=peer.sending
      if(!t||t.cancelled)continue
      const fraction=(t.token===null?t.sent:t.acknowledged)/Math.max(1,t.size)
      outgoing.set(t.id,Math.min(outgoing.get(t.id)??1,fraction))
    }
    for(const row of el('files').children){
      const active=row.source && receiving?.peer===row.source && receiving.file.id===row.fileId
      const fraction=row.source?(active?receiving.bytes/Math.max(1,receiving.file.size):0):outgoing.get(row.fileId)||0
      row.lastElementChild.style.width=100*fraction+'%'
      row.title=fraction?Math.floor(100*fraction)+'%':''
    }
  })
}
function updateTransfer(){
  if(!receiving)return
  clearTimeout(receiving.timeout)
  receiving.timeout=setTimeout(()=>abortTransfer('Transfer timed out'),45000)
  updateSendProgress()
}

async function startTransfer(peer, file, preview = false) {
  if (receiving) return notify('Finish the current transfer first')
  const large = file.size > memoryLimit
  if (large && !canSaveToDisk) return notify('This browser cannot save large files directly')
  if (large && !peer.diskProtocol) return notify('Ask the sender to refresh sooop first')
  const token = peer.diskProtocol ? crypto.getRandomValues(new Uint32Array(1))[0] : null
  const transfer = { peer, file, preview, token, bytes: 0, queued: 0, writes: Promise.resolve() }
  receiving = transfer
  try {
    if (large) {
      const name = downloadName(file)
      const extension = name.slice(name.lastIndexOf('.') + 1)
      const options = { suggestedName: name }
      if (/^[a-z0-9]{1,15}$/i.test(extension)) {
        options.types = [{ accept: { 'application/octet-stream': ['.' + extension] } }]
      }
      const handle = await window.showSaveFilePicker(options)
      if (receiving !== transfer) return
      transfer.writer = await handle.createWritable()
      if (receiving !== transfer) return await transfer.writer.abort()
    } else {
      transfer.parts = []
    }
    if (peer.channel?.readyState !== 'open') throw new Error('Disconnected')
    transfer.started = true
    updateTransfer()
    send(peer, { kind: 'get', id: file.id, token })
  } catch (error) {
    if (receiving === transfer) abortTransfer(error.name === 'AbortError' ? '' : 'Could not start the transfer')
  }
}

function abortTransfer(message) {
  const transfer = receiving
  receiving = undefined
  updateSendProgress()
  if (transfer) {
    clearTimeout(transfer.timeout)
    if (transfer.writer && !transfer.committing) transfer.writer.abort().catch(() => {})
    if (transfer.token !== null && transfer.started && !transfer.committing) {
      send(transfer.peer, { kind: 'cancel-file', token: transfer.token })
    }
  }
  if (message) notify(message)
}

async function transmit(peer, id, requestedToken) {
  const token = Number.isInteger(requestedToken) && requestedToken >= 0 &&
    requestedToken <= 0xffffffff ? requestedToken : null
  const file = offers.get(id)
  const channel = peer.channel
  if (!file || peer.sending || (file.size > memoryLimit && token === null)) {
    return send(peer, { kind: 'abort', id, token })
  }
  const transfer = { id, token, name: downloadName(file), size: file.size, acknowledged: 0, sent: 0, cancelled: false }
  peer.sending = transfer
  updateSendProgress()
  try {
    for (let offset = 0; offset < file.size; offset += 16384) {
      const next = Math.min(offset + 16384, file.size)
      const deadline = performance.now() + 45_000
      while (channel.readyState === 'open' && !transfer.cancelled &&
        (channel.bufferedAmount > transferWindow ||
          (token !== null && next - transfer.acknowledged > transferWindow))) {
        if (performance.now() > deadline) throw new Error('Transfer timed out')
        await new Promise(resolve => setTimeout(resolve, 15))
      }
      if (transfer.cancelled || !offers.has(id) || channel.readyState !== 'open') throw new Error('Transfer stopped')
      const chunk = await file.slice(offset, next).arrayBuffer()
      if (transfer.cancelled || channel.readyState !== 'open') throw new Error('Transfer stopped')
      if (token === null) {
        channel.send(chunk)
      } else {
        const packet = new Uint8Array(4 + chunk.byteLength)
        new DataView(packet.buffer).setUint32(0, token)
        packet.set(new Uint8Array(chunk), 4)
        channel.send(packet)
      }
      transfer.sent = next
      if (token === null) updateSendProgress()
    }
    transfer.awaitingSave = true
    send(peer, { kind: 'end', id, token })
    if (peer.saveReceipt && token !== null) {
      const deadline = performance.now() + 45_000
      while (!transfer.saved && !transfer.cancelled && channel.readyState === 'open' && performance.now() < deadline) {
        await new Promise(resolve => setTimeout(resolve, 50))
      }
      if (!transfer.saved) throw new Error('Save not confirmed')
      notify('Sent ' + transfer.name)
    }
  } catch {
    send(peer, { kind: 'abort', id, token })
    notify('Could not finish sending ' + transfer.name)
  } finally {
    peer.sending = null
    updateSendProgress()
  }
}

function receiveChunk(transfer, data) {
  if (!transfer.started || transfer.committing || !(data instanceof ArrayBuffer)) return
  let chunk = new Uint8Array(data)
  if (transfer.token !== null) {
    if (data.byteLength <= 4 || new DataView(data).getUint32(0) !== transfer.token) return
    chunk = chunk.subarray(4)
  }
  if (!transfer.writer) {
    transfer.bytes += chunk.byteLength
    if (transfer.bytes > transfer.file.size) return abortTransfer('Invalid transfer size')
    transfer.parts.push(chunk)
    if (transfer.token !== null) {
      send(transfer.peer, { kind: 'file-progress', token: transfer.token, bytes: transfer.bytes })
    }
    return updateTransfer()
  }

  transfer.queued += chunk.byteLength
  if (transfer.queued > transferWindow || transfer.bytes + transfer.queued > transfer.file.size) {
    return abortTransfer('Invalid transfer size')
  }
  transfer.writes = transfer.writes.then(async () => {
    if (receiving !== transfer) return
    await transfer.writer.write(chunk)
    if (receiving !== transfer) return
    transfer.queued -= chunk.byteLength
    transfer.bytes += chunk.byteLength
    send(transfer.peer, { kind: 'file-progress', token: transfer.token, bytes: transfer.bytes })
    updateTransfer()
  }).catch(() => {
    if (receiving === transfer) abortTransfer('Could not write to disk')
  })
}

async function finishTransfer(transfer) {
  await transfer.writes
  if (receiving !== transfer) return
  if (transfer.bytes !== transfer.file.size) return abortTransfer('Transfer interrupted')
  clearTimeout(transfer.timeout)
  transfer.committing = true
  try {
    if (transfer.writer) {
      await transfer.writer.close()
    } else {
      const blob = new Blob(transfer.parts, { type: transfer.file.type || 'application/octet-stream' })
      if (transfer.preview) {
        showImagePreview(blob, transfer.file.name)
      } else {
        const anchor = document.createElement('a')
        anchor.href = URL.createObjectURL(blob)
        anchor.download = downloadName(transfer.file)
        anchor.click()
        setTimeout(() => URL.revokeObjectURL(anchor.href), 15000)
      }
    }
    if (transfer.token !== null) send(transfer.peer, { kind: 'file-saved', token: transfer.token })
    if (receiving === transfer) abortTransfer(transfer.preview ? '' : 'Transfer complete')
  } catch {
    if (receiving === transfer) {
      transfer.committing = false
      abortTransfer('Could not save the file')
    }
  }
}

function receive(peer, data) {
  const transfer = receiving
  if (typeof data !== 'string') {
    if (transfer?.peer === peer) receiveChunk(transfer, data)
    return
  }

  let message
  try { message = JSON.parse(data) } catch { return }
  if (!message || typeof message !== 'object') return
  if (message.kind === 'file-capabilities' && message.disk === 1) {
    peer.diskProtocol = true
    peer.saveReceipt = message.saveReceipt === true
    if (message.chunkedText === true && !peer.chunkedText) {
      peer.chunkedText = true
      if (!dirty) sendText(peer, textState())
    }
  }
  const sending = peer.sending
  if (sending && sending.token !== null && message.token === sending.token) {
    if (message.kind === 'cancel-file') sending.cancelled = true
    if (message.kind === 'file-saved' && sending.awaitingSave) sending.saved = true
    if (message.kind === 'file-progress' && Number.isInteger(message.bytes) &&
        message.bytes > sending.acknowledged && message.bytes <= sending.sent) {
      sending.acknowledged = message.bytes
      updateSendProgress()
    }
  }
  if(message.kind==='hello'&&typeof message.name==='string'&&message.name.length<=32){
    peer.name=message.name
    status()
    render()
  }
  if (message.kind === 'text-part') receiveTextPart(peer, message)
  if (message.kind === 'text' && typeof message.value === 'string' &&
      message.value.length <= legacyTextLimit) receiveText(message)

  if (message.kind === 'files' && Array.isArray(message.files)) {
    peer.files = message.files.slice(0, 100).filter(file =>
      file && typeof file.id === 'string' && typeof file.name === 'string' && Number.isInteger(file.size) &&
      file.size >= 0 && file.size <= limit)
    render()
  }
  if (message.kind === 'get') transmit(peer, message.id, message.token)
  if (transfer?.peer !== peer || message.id !== transfer.file.id ||
      (message.token ?? null) !== transfer.token || !transfer.started || transfer.committing) return
  if (message.kind === 'abort') return abortTransfer('File unavailable or sender busy')
  if (message.kind === 'end') finishTransfer(transfer)
}

function disconnect(id) {
  const peer = peers.get(id)
  if (!peer) return
  peers.delete(id)
  updateSendProgress()
  clearTimeout(peer.timeout)
  peer.pc.close()
  if (receiving?.peer === peer) abortTransfer('Sender disconnected')
  render()
  status()
}

function attach(peer, channel) {
  peer.channel = channel
  channel.binaryType = 'arraybuffer'
  channel.onopen = () => {
    if(peers.get(peer.id)!==peer)return
    clearTimeout(peer.timeout)
    peer.failed = false
    if(login.open) login.close()
    notify('Device connected')
    if (!dirty) sendText(peer, textState())
    send(peer,{kind:'hello',name:deviceName})
    send(peer, { kind: 'file-capabilities', disk: 1, chunkedText: true, saveReceipt: true })
    send(peer, list())
    status()
  }
  channel.onmessage = event => receive(peer, event.data)
  channel.onclose = () => {
    if(peers.get(peer.id)!==peer)return
    peer.failed = true
    peer.files = []
    if (receiving?.peer === peer) abortTransfer('Transfer interrupted')
    status()
    render()
  }
}

function createPeer(id) {
  const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] })
  const peer = { id, pc, files: [] }
  clearTimeout(timer)
  joining=false
  peers.set(id, peer)
  status()
  peer.timeout = setTimeout(() => { peer.failed = true; status() }, 20000)
  return peer
}

async function makeOffer(id) {
  if (peers.has(id) || !socket || socket.readyState !== WebSocket.OPEN) return
  const peer = createPeer(id)
  try {
    attach(peer, peer.pc.createDataChannel('relay'))
    await peer.pc.setLocalDescription(await peer.pc.createOffer())
    await waitForIce(peer.pc)
    socket.send(JSON.stringify({ kind: 'offer', target: id, sdp: peer.pc.localDescription.sdp }))
  } catch {
    peer.failed = true
    status()
  }
}

function waitForIce(pc) {
  if (pc.iceGatheringState === 'complete') return Promise.resolve()
  return new Promise(resolve => {
    const timeout = setTimeout(resolve, 4500)
    pc.addEventListener('icegatheringstatechange', () => {
      if (pc.iceGatheringState === 'complete') {
        clearTimeout(timeout)
        resolve()
      }
    }, { once: true })
  })
}

async function answerOffer(id, sdp) {
  const peer = createPeer(id)
  try {
    peer.pc.ondatachannel = event => attach(peer, event.channel)
    await peer.pc.setRemoteDescription({ type: 'offer', sdp })
    await peer.pc.setLocalDescription(await peer.pc.createAnswer())
    await waitForIce(peer.pc)
    if (peers.get(id)===peer && socket?.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ kind: 'answer', target: id, sdp: peer.pc.localDescription.sdp }))
    }
  } catch {
    peer.failed = true
    status()
  }
}

function clearRoom(preserve=false){
  if(el('imageDialog').open)el('imageDialog').close()
  clearTimeout(debounce)
  clearTimeout(timer)
  socket?.close()
  socket=undefined
  uid=undefined
  for(const id of [...peers.keys()])disconnect(id)
  if(!preserve){offers.clear();note.value=''}
  dirty=!!note.value
  author=''
  revision=0
  pending=undefined
  roomCode=undefined
  joining=false
  el('conflict').hidden=true
  picker.value=''
  el('copyCode').textContent='••••••'
  el('share').textContent=''
  el('qr').getContext('2d').clearRect(0,0,800,800)
  el('copyCode').disabled=el('copyQR').disabled=el('share').disabled=true
  count()
  render()
  status()
}

function connect(action,code){
  clearRoom(true)
  joining=action==='join'
  if(joining)timer=setTimeout(()=>{clearRoom(true);notify('Connection timed out')},25000)
  status()
  const ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/live')
  socket=ws
  ws.onopen=()=>ws.send(JSON.stringify({action,code}))
  ws.onmessage=async event=>{
    if(ws!==socket)return
    const message=JSON.parse(event.data)
    if(message.kind==='welcome'){
      uid=message.uid
      roomCode=message.code
      if(roomCode)showCode()
      if(dirty)publish()
      for(const id of message.others)if(uid<id)makeOffer(id)
      status()
    }
    if(message.kind==='joined' && uid<message.uid)makeOffer(message.uid)
    if(message.kind==='offer')answerOffer(message.uid,message.sdp)
    if(message.kind==='answer'){
      const peer=peers.get(message.uid)
      if(peer)await peer.pc.setRemoteDescription({type:'answer',sdp:message.sdp})
    }
    if(message.kind==='left'){
      disconnect(message.uid)
      if(!peers.size && !login.open)clearRoom(true)
    }
    if(message.kind==='room_closed'){
      clearRoom()
      notify('Device disconnected')
    }
  }
  ws.onclose=event=>{
    if(ws!==socket)return
    clearRoom(true)
    if(action==='join'){
      openDialog(true)
      notify(({4401:'Check the code and try again',4429:'Try again in a minute',4408:'Room full'})[event.code]||'Connection lost')
      connect('create')
    }else notify('Offline. Tap Connect to retry.')
  }
}
function showCode(){
  const url=new URL('/',location.origin)
  url.searchParams.set('code',roomCode)
  el('copyCode').replaceChildren(...[...roomCode].map(d=>Object.assign(document.createElement('span'),{textContent:d})))
  el('share').textContent=url.host+url.pathname+url.search
  el('share').value=url.href
  el('share').classList.toggle('long',el('share').textContent.length>24)
  el('copyCode').disabled=el('share').disabled=false
  QR.toCanvas(el('qr'),url.href,{width:528,margin:0},err=>{el('copyQR').disabled=!!err})
}
function openDialog(receive){
  login.classList.toggle('receive',receive)
  el('incoming').hidden=!receive
  el('outgoing').hidden=receive
  el('host').setAttribute('aria-pressed',!receive)
  el('join').setAttribute('aria-pressed',receive)
  if(!login.open)login.showModal()
  if(receive){field.focus();field.select();digits()}
}
el('host').onclick=()=>{if(!socket)connect('create');openDialog(false)}
el('join').onclick=()=>openDialog(true)
el('connect').onclick=()=>{
  if(joining||peers.size){
    clearRoom()
    return
  }
  if(!socket)connect('create')
  openDialog(false)
}
login.onclick=e=>{if(e.target===login)login.close()}
login.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  if(!el('incoming').hidden){
    if(field.value.length!==6)return notify('Enter all six digits')
    if(field.value===roomCode)return notify('Enter the other device’s code')
    connect('join',field.value)
    field.value=''
    digits()
  }
  login.close()
}
function canvasPNG(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Image unavailable')), 'image/png')
  })
}

async function toPNG(blob) {
  if (blob.type === 'image/png') return blob
  const bitmap = await createImageBitmap(blob)
  try {
    if (bitmap.width * bitmap.height > 40_000_000) throw new Error('Image too large')
    const canvas = document.createElement('canvas')
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    canvas.getContext('2d').drawImage(bitmap, 0, 0)
    return await canvasPNG(canvas)
  } finally {
    bitmap.close()
  }
}

async function copyImage(makePNG, success = 'Image copied') {
  try {
    if (!navigator.clipboard?.write || !window.ClipboardItem) throw new Error('Clipboard unavailable')
    const png = makePNG()
    // Start the clipboard write in the click, before asynchronous conversion.
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })])
    notify(success)
  } catch {
    notify('Could not copy the image. Check your browser clipboard permissions.')
  }
}

const imageDialog = el('imageDialog')
let imageURL
function showImagePreview(blob, name) {
  if (imageURL) URL.revokeObjectURL(imageURL)
  imageURL = URL.createObjectURL(blob)
  el('imageTitle').textContent = name
  el('imageFull').src = imageURL
  el('copyPreview').onclick = () => copyImage(() => toPNG(blob))
  if (!imageDialog.open) imageDialog.showModal()
}
el('closeImage').onclick = () => imageDialog.close()
imageDialog.addEventListener('close', () => {
  if (imageDialog.open) return
  URL.revokeObjectURL(imageURL)
  imageURL = undefined
  el('imageFull').removeAttribute('src')
  el('copyPreview').onclick = null
})
el('copyCode').onclick = async () => {
  try {
    await navigator.clipboard.writeText(roomCode)
    notify('Code copied')
  } catch {
    notify('Could not copy the code. Select it to copy manually.')
  }
}
el('copyQR').onclick = () =>
  copyImage(() => canvasPNG(el('qr')), 'QR image copied')

el('share').onclick = async () => {
  try {
    await navigator.clipboard.writeText(el('share').value)
    notify('Invite link copied')
  } catch {
    getSelection().selectAllChildren(el('share'))
    notify('Select the link and copy it')
  }
}

function pasteFiles(files) {
  const transferable = [...files].filter(file =>
    file && file.size > 0 &&
    file.type)
  if (!transferable.length) return false
  upload(transferable)
  return true
}

document.addEventListener('paste', event => {
  if (login.open) return
  const files = [...(event.clipboardData?.items || [])]
    .filter(item => item.kind === 'file')
    .map(item => item.getAsFile())
    .filter(Boolean)
  if (files.length) {
    event.preventDefault()
    pasteFiles(files)
  }
})

el('paste').onclick = async () => {
  if (!navigator.clipboard?.read) return notify('Use Ctrl+V here or choose a file')
  try {
    const items = await navigator.clipboard.read()
    const files = []
    for (const item of items) {
      for (const type of item.types) {
        if (type.startsWith('image/') || type.startsWith('video/') || type === 'application/pdf' || type === 'application/octet-stream') {
          const blob = await item.getType(type)
          files.push(new File([blob], 'clipboard-' + Date.now() + '.' + (extensions.get(type) || 'bin'), { type }))
        }
      }
    }
    if (!pasteFiles(files)) notify('No supported file was available. Try Ctrl+V or choose a file.')
  } catch {
    notify('Allow clipboard access, then try again or choose a file.')
  }
}

for(const id of ['copy','paste','clear','closeImage'])el(id).innerHTML=icons[id]
el('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(note.value)
    notify('Text copied')
  } catch {
    note.select()
    notify('Select the text and copy it')
  }
}


drop.onclick = () => picker.click()
picker.onchange = () => upload(picker.files)
document.ondragover = event => {
  event.preventDefault()
  drop.classList.add('over')
}
document.ondragleave = () => drop.classList.remove('over')
document.ondrop = event => {
  event.preventDefault()
  drop.classList.remove('over')
  upload(event.dataTransfer.files)
}

function upload(files) {
  if (login.open) return
  for (const file of files) {
    if (file.size > limit || offers.size >= 100) {
      notify('Limit: 2 GB per file, 100 files')
      continue
    }
    offers.set(crypto.randomUUID(), file)
  }
  picker.value = ''
  render()
  broadcast(list())
}

const queryCode = new URLSearchParams(location.search).get('code')
if (queryCode && /^\d{6}$/.test(queryCode)) {
  el('roomInput').value = queryCode
  digits()
  history.replaceState(null,'','/')
  openDialog(true)
}
count()
