import { useNavigate } from 'react-router-dom'
import { Bell, Users, Briefcase, Lightbulb, TrendingUp, ArrowRight, Plus } from 'lucide-react'
import { AppShell, PageHeader } from '../../components/layout/Shell'
import Badge from '../../components/ui/Badge'
import Btn from '../../components/ui/Btn'
import { useCreators } from '../../hooks/useCreators'

const trends = [
  { rank:'01', text:'Reformer Pilates Challenge — 30 Tage Doku', score:98, hot:true },
  { rank:'02', text:'Anti-Diet-Culture Frühstücksroutine',       score:91, hot:false },
  { rank:'03', text:'GRWM Fitness vor 6 Uhr',                    score:87, hot:false },
  { rank:'04', text:'Proteinreiche Snacks unter 5 Min',          score:82, hot:false },
  { rank:'05', text:'Wind-Down Routine — Stretching + Mindset',  score:76, hot:false },
]

const deals = [
  { brand:'Foodspring × Lena Braun',  desc:'Jun 2026', status:'Bestätigt',   val:'€5.500', v:'ok'   },
  { brand:'Studio Pilates × Lena',    desc:'Aug 2026', status:'Verhandlung', val:'€7.000', v:'warn' },
  { brand:'Teveo × Sara Koch',         desc:'Jul 2026', status:'Offen',       val:'€3.200', v:'info' },
]

const ideas = [
  { text:'„Mein erstes Reformer-Erlebnis" — Pilates Doku', talent:'Lena', hot:true  },
  { text:'Protein-Snacks in 5 Min — echte Küche',          talent:'Lena', hot:false },
  { text:'Was ich wirklich nach dem Training esse',          talent:'Lena', hot:false },
]

const cols = ['bg-ok/15 text-ok','bg-purple-400/15 text-purple-400','bg-info/15 text-info','bg-warn/15 text-warn']
const ini  = n => n?.split(' ').map(x=>x[0]).join('').toUpperCase().slice(0,2)||'?'

function Stat({ label, value, sub, icon:Icon, color='text-accent' }) {
  return (
    <div className="bg-s2 border border-s3 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-t3">{label}</p>
        {Icon && <div className="w-6 h-6 rounded-md bg-s3 flex items-center justify-center"><Icon size={12} strokeWidth={1.75} className="text-t3" /></div>}
      </div>
      <p className={`text-xl font-semibold ${color}`}>{value}</p>
      {sub && <p className="text-xs text-t3 mt-1">{sub}</p>}
    </div>
  )
}

function Section({ title, badge, action, children }) {
  return (
    <div className="bg-s2 border border-s3 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-s3">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-t1">{title}</p>
          {badge && <Badge variant="accent">{badge}</Badge>}
        </div>
        {action}
      </div>
      {children}
    </div>
  )
}

export default function TeamDashboard() {
  const navigate = useNavigate()
  const { creators, loading } = useCreators()
  const active = creators.filter(c => c.active)
  const now = new Date().toLocaleDateString('de-DE', { weekday:'long', day:'numeric', month:'long' })

  return (
    <AppShell role="team">
      <PageHeader
        title="Dashboard"
        sub={now}
        action={
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 text-xs border border-s4 px-3 py-1.5 rounded-lg text-t3 hover:text-t2 hover:bg-s3 transition-colors">
              <Bell size={11} strokeWidth={1.75} /> 3 Alerts
            </button>
            <span className="text-xs bg-accent text-accent-dark font-semibold px-3 py-1.5 rounded-lg">KW 20</span>
          </div>
        }
      />

      <div className="p-5 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-3">
          <Stat label="Aktive Talents"     value={loading ? '–' : String(active.length)} sub={`von ${creators.length} gesamt`} icon={Users}    color="text-ok" />
          <Stat label="Offene Brand Deals" value="5"    sub="2 in Verhandlung"           icon={Briefcase} color="text-info" />
          <Stat label="Content-Ideen KW"   value="10"   sub="AI-generiert"               icon={Lightbulb} color="text-accent" />
          <Stat label="Ø Engagement Rate"  value="6.8%" sub="+0.4% vs. Vorwoche"         icon={TrendingUp} color="text-warn" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Talents */}
          <Section title="Top Talents" action={
            <button onClick={() => navigate('/team/talents')} className="flex items-center gap-1 text-xs text-t3 hover:text-accent transition-colors">
              Alle <ArrowRight size={11} strokeWidth={2} />
            </button>
          }>
            {loading ? (
              <div className="py-8 flex justify-center">
                <div className="w-4 h-4 border border-accent border-t-transparent rounded-full animate-spin" />
              </div>
            ) : active.length === 0 ? (
              <div className="py-8 text-center space-y-3">
                <p className="text-xs text-t3">Noch keine Creator</p>
                <Btn size="xs" icon={Plus} onClick={() => navigate('/team/talents')}>Creator anlegen</Btn>
              </div>
            ) : active.slice(0,5).map((c,i) => (
              <div key={c.id} className="flex items-center gap-3 px-4 py-2.5 border-b border-s3 last:border-0 hover:bg-s3/40 transition-colors">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-2xs font-semibold shrink-0 ${cols[i%cols.length]}`}>{ini(c.name)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-t1 truncate">{c.name}</p>
                  <p className="text-2xs text-t3">{(c.niche||[]).slice(0,2).join(' · ')||'—'}</p>
                </div>
                <span className="text-xs font-semibold text-ok">{c.avg_engagement ? `${c.avg_engagement}%` : '—'}</span>
              </div>
            ))}
          </Section>

          {/* Trends */}
          <Section title="Trend Radar" badge="NEU">
            {trends.map(t => (
              <div key={t.rank} className="flex items-center gap-3 px-4 py-2.5 border-b border-s3 last:border-0">
                <span className="text-2xs font-semibold text-t3 w-4 shrink-0">{t.rank}</span>
                <p className="text-xs text-t2 flex-1 leading-snug">{t.text}</p>
                <span className={`text-2xs font-bold px-2 py-0.5 rounded-full shrink-0 ${t.hot ? 'bg-accent text-accent-dark' : 'bg-ok/10 text-ok'}`}>
                  {t.score}{t.hot ? ' 🔥' : ''}
                </span>
              </div>
            ))}
          </Section>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Deals */}
          <Section title="Brand Deal Pipeline" action={<Btn size="xs" icon={Plus} onClick={() => navigate('/team/deals')}>Deal</Btn>}>
            {deals.map(d => (
              <div key={d.brand} className="flex items-center gap-3 px-4 py-2.5 border-b border-s3 last:border-0">
                <Badge variant={d.v}>{d.status}</Badge>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-t1 truncate">{d.brand}</p>
                  <p className="text-2xs text-t3">{d.desc}</p>
                </div>
                <span className="text-xs font-semibold text-t1 shrink-0">{d.val}</span>
              </div>
            ))}
          </Section>

          {/* Ideas */}
          <Section title="KI Content-Ideen" action={<span className="text-2xs text-t3 cursor-pointer hover:text-t2">Alle 10</span>}>
            {ideas.map((idea,i) => (
              <div key={i} className="flex items-start gap-3 px-4 py-2.5 border-b border-s3 last:border-0">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-2xs font-semibold shrink-0 mt-0.5 ${idea.hot ? 'bg-accent text-accent-dark' : 'bg-s3 text-t3'}`}>{i+1}</div>
                <p className="text-xs flex-1 leading-snug text-t2">{idea.text}</p>
                <Badge variant="purple">{idea.talent}</Badge>
              </div>
            ))}
          </Section>
        </div>
      </div>
    </AppShell>
  )
}
