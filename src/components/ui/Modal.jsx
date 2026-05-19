import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, children, width='max-w-xl' }) {
  useEffect(() => {
    const fn = e => e.key === 'Escape' && onClose()
    if (open) document.addEventListener('keydown', fn)
    return () => document.removeEventListener('keydown', fn)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className={`relative w-full ${width} bg-s2 border border-s4 rounded-xl shadow-modal animate-in fade-in zoom-in-95 duration-150`}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-s4">
          <p className="text-md font-semibold text-t1">{title}</p>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-lg text-t3 hover:text-t1 hover:bg-s3 transition-colors">
            <X size={14} strokeWidth={2} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}
