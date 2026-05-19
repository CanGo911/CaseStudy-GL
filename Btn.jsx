const v = {
  primary:   'bg-accent text-accent-dark hover:bg-[#d4f570] font-semibold',
  secondary: 'bg-s3 text-t1 hover:bg-s4 border border-s5',
  ghost:     'text-t2 hover:text-t1 hover:bg-s3',
  danger:    'bg-err/10 text-err hover:bg-err/20 border border-err/20',
}
const s = {
  xs: 'text-xs px-2.5 py-1 rounded gap-1.5',
  sm: 'text-sm px-3 py-1.5 rounded gap-1.5',
  md: 'text-base px-4 py-2 rounded-md gap-2',
}

export default function Btn({ children, variant='primary', size='md', loading, icon:Icon, onClick, disabled, type='button', className='' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled||loading}
      className={`inline-flex items-center transition-all duration-100 disabled:opacity-40 disabled:cursor-not-allowed ${v[variant]} ${s[size]} ${className}`}
    >
      {loading
        ? <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
        : Icon ? <Icon size={13} strokeWidth={2} /> : null}
      {children}
    </button>
  )
}
