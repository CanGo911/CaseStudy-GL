import { useNavigate, useLocation } from 'react-router-dom'
import { Zap, LayoutDashboard, Users, Radar, Lightbulb, Briefcase, BarChart2, Mail, TrendingUp, Calendar, Settings, ArrowLeftRight } from 'lucide-react'

const teamNav = [
  { label: 'Overview', items: [
    { icon: LayoutDashboard, label: 'Dashboard',     path: '/team' },
    { icon: Users,           label: 'Talents',       path: '/team/talents' },
  ]},
  { label: 'Operations', items: [
    { icon: Radar,           label: 'Trend Radar',   path: '/team/trends' },
    { icon: Lightbulb,       label: 'Content-Ideen', path: '/team/ideas' },
    { icon: Calendar,        label: 'Kalender',      path: '/team/calendar' },
  ]},
  { label: 'Sales', items: [
    { icon: Briefcase,       label: 'Brand Deals',   path: '/team/deals' },
    { icon: Mail,            label: 'Outreach',      path: '/team/outreach' },
  ]},
  { label: 'Analytics', items: [
    { icon: BarChart2,       label: 'Performance',   path: '/team/performance' },
    { icon: TrendingUp,      label: 'Einnahmen',     path: '/team/revenue' },
  ]},
]

const creatorNav = [
  { label: 'Mein Bereich', items: [
    { icon: LayoutDashboard, label: 'Dashboard',     path: '/creator' },
    { icon: Radar,           label: 'Meine Trends',  path: '/creator/trends' },
    { icon: Lightbulb,       label: 'Content-Ideen', path: '/creator/ideas' },
    { icon: Calendar,        label: 'Kalender',      path: '/creator/calendar' },
  ]},
  { label: 'Deals & Stats', items: [
    { icon: Briefcase,       label: 'Brand Deals',   path: '/creator/deals' },
    { icon: BarChart2,       label: 'Performance',   path: '/creator/performance' },
  ]},
]

function Item({ icon: Icon, label, path }) {
  const navigate  = useNavigate()
  const { pathname } = useLocation()
  const active    = pathname === path

  return (
    <button
      onClick={() => navigate(path)}
      className={`w-full flex items-center gap-2.5 px-2.5 py-[7px] rounded-lg text-xs font-medium transition-all duration-100 group
        ${active ? 'bg-s3 text-t1' : 'text-t3 hover:text-t2 hover:bg-s2'}`}
    >
      <Icon size={13} strokeWidth={active ? 2.5 : 1.75} className={active ? 'text-accent' : ''} />
      <span className="flex-1 text-left">{label}</span>
      {active && <span className="w-1 h-1 rounded-full bg-accent shrink-0" />}
    </button>
  )
}

export default function Sidebar({ role }) {
  const navigate = useNavigate()
  const nav = role === 'team' ? teamNav : creatorNav

  return (
    <aside className="w-48 bg-s1 border-r border-s3 flex flex-col h-screen sticky top-0 shrink-0">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-s3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-accent flex items-center justify-center shrink-0">
            <Zap size={12} strokeWidth={2.5} className="text-accent-dark" />
          </div>
          <div>
            <p className="text-xs font-semibold text-t1 leading-tight">Goodlife OS</p>
            <p className="text-2xs text-t3 leading-tight">{role === 'team' ? 'Team Admin' : 'Creator'}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 overflow-y-auto scrollbar-none space-y-4">
        {nav.map(section => (
          <div key={section.label}>
            <p className="text-2xs font-semibold text-t3 uppercase tracking-widest px-2.5 mb-1.5">{section.label}</p>
            <div className="space-y-0.5">
              {section.items.map(item => <Item key={item.path} {...item} />)}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-3 border-t border-s3 space-y-0.5">
        <button onClick={() => navigate('/settings')} className="w-full flex items-center gap-2.5 px-2.5 py-[7px] rounded-lg text-xs text-t3 hover:text-t2 hover:bg-s2 transition-colors">
          <Settings size={13} strokeWidth={1.75} />
          <span>Einstellungen</span>
        </button>
        <button onClick={() => navigate('/')} className="w-full flex items-center gap-2.5 px-2.5 py-[7px] rounded-lg text-xs text-t3 hover:text-t2 hover:bg-s2 transition-colors">
          <ArrowLeftRight size={13} strokeWidth={1.75} />
          <span>Ansicht wechseln</span>
        </button>
      </div>
    </aside>
  )
}
