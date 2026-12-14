import { createRoot } from 'react-dom/client'
import { BorderBeam } from 'border-beam'
import stop from '@phosphor-icons/core/assets/regular/prohibit.svg'
import download from '@phosphor-icons/core/assets/regular/cloud-arrow-down.svg'
import file from '@phosphor-icons/core/assets/regular/file.svg'
import image from '@phosphor-icons/core/assets/regular/image.svg'
import copy from '@phosphor-icons/core/assets/regular/copy.svg'
import paste from '@phosphor-icons/core/assets/regular/clipboard.svg'
import clear from '@phosphor-icons/core/assets/regular/trash.svg'
import closeImage from '@phosphor-icons/core/assets/regular/x.svg'
export default { stop, download, file, image, copy, paste, clear, closeImage }
const root = createRoot(document.getElementById('beam'))
export function beam(active) {
  root.render(active && !matchMedia('(prefers-reduced-motion: reduce)').matches ?
    <BorderBeam size="sm" borderRadius={53} brightness={1.8} colorVariant="ice" style={{ width: '100%', height: '100%', borderRadius: 53 }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 53 }} />
    </BorderBeam> : null)
}
