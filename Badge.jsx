const map = {
  default: 'bg-s3 text-t2',
  accent:  'bg-accent/15 text-accent',
  ok:      'bg-ok/10 text-ok',
  warn:    'bg-warn/10 text-warn',
  err:     'bg-err/10 text-err',
  info:    'bg-info/10 text-info',
  purple:  'bg-purple-400/10 text-purple-400',
}

export default function Badge({ children, variant='default', className='' }) {
  return (
    <span className={`inline-flex items-center text-2xs font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide ${map[variant]} ${className}`}>
      {children}
    </span>
  )
}
