import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, Building2, User, ArrowRight } from 'lucide-react'

const roles = [
  { id: 'team',    icon: Building2, label: 'Goodlife Team',  desc: 'Talents, Deals & Performance', path: '/team',    color: 'ok'     },
  { id: 'creator', icon: User,      label: 'Creator View',   desc: 'Trends, Ideen & Brand Deals',  path: '/creator', color: 'accent' },
]

export default function Login() {
  const [sel, setSel] = useState(null)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-s0 flex items-center justify-center p-4">
      {/* subtle grid bg */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '48px 48px' }} />

      <div className="relative w-full max-w-xs">
        <div className="bg-s2 border border-s4 rounded-xl p-7 shadow-modal">

          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-7">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Zap size={14} strokeWidth={2.5} className="text-accent-dark" />
            </div>
            <div>
              <p className="text-sm font-semibold text-t1">Goodlife OS</p>
              <p className="text-2xs text-t3">Creator Management</p>
            </div>
          </div>

          <p className="text-lg font-semibold text-t1 mb-0.5">Willkommen</p>
          <p className="text-xs text-t3 mb-5">Wähle deine Rolle</p>

          <div className="space-y-2 mb-5">
            {roles.map(r => {
              const Icon = r.icon
              const active = sel === r.id
              const isAccent = r.color === 'accent'
              return (
                <button key={r.id} onClick={() => setSel(r.id)}
                  className={`w-full text-left p-3.5 rounded-lg border transition-all duration-150
                    ${active
                      ? isAccent ? 'border-accent/40 bg-accent/8' : 'border-ok/40 bg-ok/8'
                      : 'border-s4 hover:border-s5 hover:bg-s3'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors
                      ${active ? isAccent ? 'bg-accent/20' : 'bg-ok/20' : 'bg-s3'}`}>
                      <Icon size={15} strokeWidth={1.75}
                        className={active ? isAccent ? 'text-accent' : 'text-ok' : 'text-t3'} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-t1">{r.label}</p>
                      <p className="text-xs text-t3">{r.desc}</p>
                    </div>
                    {active && <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${isAccent ? 'bg-accent' : 'bg-ok'}`} />}
                  </div>
                </button>
              )
            })}
          </div>

          <button
            disabled={!sel}
            onClick={() => navigate(roles.find(r => r.id === sel)?.path)}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all
              ${sel ? 'bg-accent text-accent-dark hover:bg-[#d4f570] cursor-pointer' : 'bg-s3 text-t3 cursor-not-allowed'}`}>
            {sel ? <><span>Öffnen</span><ArrowRight size={14} strokeWidth={2} /></> : 'Rolle wählen'}
          </button>

          <p className="text-center text-2xs text-t3 mt-4">Goodlife OS · v3.0</p>
        </div>
      </div>
    </div>
  )
}
