export default function Field({ label, error, hint, className='', textarea, rows=3, ...p }) {
  const base = `w-full bg-s2 border text-t1 text-base rounded-md px-3 placeholder:text-t3
    transition-colors focus:outline-none focus:border-accent/50 focus:bg-s3
    ${error ? 'border-err/40' : 'border-s4 hover:border-s5'}`

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-xs font-medium text-t2">{label}</label>}
      {textarea
        ? <textarea rows={rows} className={`${base} py-2.5 resize-none`} {...p} />
        : <input className={`${base} py-2`} {...p} />}
      {error && <p className="text-2xs text-err">{error}</p>}
      {hint && !error && <p className="text-2xs text-t3">{hint}</p>}
    </div>
  )
}
