import { Bell, TrendingUp, BarChart2, Briefcase } from 'lucide-react'
import { AppShell, PageHeader } from '../../components/layout/Shell'
import Badge from '../../components/ui/Badge'

const trends = [
  { rank:'01', text:'Reformer Pilates Challenge — 30 Tage Doku', score:98, hot:true,  tag:'Perfekt für dich' },
  { rank:'02', text:'Anti-Diet-Culture Frühstücksroutine',       score:91, hot:false, tag:'Deine Nische'     },
  { rank:'03', text:'GRWM Fitness vor 6 Uhr',                    score:87, hot:false, tag:null               },
  { rank:'04', text:'Proteinreiche Snacks unter 5 Min',          score:82, hot:false, tag:null               },
  { rank:'05', text:'Wind-Down Routine — Stretching + Mindset',  score:76, hot:false, tag:null               },
]
const ideas = [
  { text:'„Mein erstes Reformer-Erlebnis" — Pilates Doku', format:'TikTok', hot:true  },
  { text:'Protein-Snacks in 5 Min — echte Küche',          format:'Reel',   hot:false },
  { text:'Was ich wirklich nach dem Training esse',          format:'TikTok', hot:false },
  { text:'Morning Routine vor 6 Uhr — GRWM + Pilates',     format:'Serie',  hot:false },
]
const deals = [
  { brand:'Foodspring',   desc:'Jun 2026', status:'Bestätigt',   val:'€5.500', v:'ok'   },
  { brand:'Studio Pilates', desc:'Aug 2026', status:'Verhandlung', val:'€7.000', v:'warn' },
  { brand:'Oase / Teveo', desc:'Outfit Serie', status:'Angefragt', val:'€3.200', v:'info' },
]
const perf = [
  { label:'Saves Rate',            val:'4.2×',  color:'text-purple-400' },
  { label:'Ø Reichweite pro Post', val:'52K',   color:'text-ok'         },
  { label:'Kommentare diese Woche',val:'+38%',  color:'text-ok'         },
  { label:'Bester Post KW 20',     val:'2.1M',  color:'text-t1'         },
]

function Stat({ label, value, sub, color='text-accent' }) {
  return (
    <div className="bg-s2 border border-s3 rounded-lg p-4">
      <p className="text-xs text-t3 mb-2">{label}</p>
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
        {action && <span className="text-2xs text-t3 cursor-pointer hover:text-t2">{action}</span>}
      </div>
      {children}
    </div>
  )
}

export default function CreatorDashboard() {
  const now = new Date().toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})
  return (
    <AppShell role="creator">
      <PageHeader
        title="Guten Morgen, Lena 👋"
        sub={`${now} · Weekly Digest ist bereit`}
        action={
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-s4 text-t3 hover:text-t2 hover:bg-s3 transition-colors">
              <Bell size={13} strokeWidth={1.75} />
            </button>
            <button className="text-xs bg-accent text-accent-dark font-semibold px-3 py-1.5 rounded-lg hover:bg-[#d4f570] transition-colors">
              Digest lesen
            </button>
          </div>
        }
      />

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-4 gap-3">
          <Stat label="TikTok Follower"  value="280K"  sub="+2.4K diese Woche"  color="text-ok"     />
          <Stat label="Instagram"        value="145K"  sub="+890 diese Woche"   color="text-purple-400" />
          <Stat label="Engagement Rate"  value="7.4%"  sub="+0.8% vs. Vorwoche" color="text-accent" />
          <Stat label="Nächster Deal"    value="€5.5K" sub="Foodspring · Jun"    color="text-warn"   />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Section title="Deine Top Trends" badge="NEU">
            {trends.map(t => (
              <div key={t.rank} className="flex items-center gap-3 px-4 py-2.5 border-b border-s3 last:border-0">
                <span className="text-2xs font-semibold text-t3 w-4 shrink-0">{t.rank}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-t2 leading-snug truncate">{t.text}</p>
                  {t.tag && <p className="text-2xs text-ok font-semibold mt-0.5">{t.tag}</p>}
                </div>
                <span className={`text-2xs font-bold px-2 py-0.5 rounded-full shrink-0 ${t.hot ? 'bg-accent text-accent-dark' : 'bg-ok/10 text-ok'}`}>
                  {t.score}{t.hot ? ' 🔥' : ''}
                </span>
              </div>
            ))}
          </Section>

          <Section title="Content-Ideen KW 20" action="Alle 10">
            {ideas.map((idea,i) => (
              <div key={i} className="flex items-start gap-3 px-4 py-2.5 border-b border-s3 last:border-0">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-2xs font-semibold shrink-0 mt-0.5 ${idea.hot ? 'bg-accent text-accent-dark' : 'bg-s3 text-t3'}`}>{i+1}</div>
                <p className="text-xs flex-1 leading-snug text-t2">{idea.text}</p>
                <Badge variant="purple">{idea.format}</Badge>
              </div>
            ))}
          </Section>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Section title="Deine Brand Deals" action="Details">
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

          <Section title="Performance" action="Vollbericht">
            {perf.map(p => (
              <div key={p.label} className="flex items-center justify-between px-4 py-2.5 border-b border-s3 last:border-0">
                <p className="text-xs text-t3">{p.label}</p>
                <span className={`text-xs font-semibold ${p.color}`}>{p.val}</span>
              </div>
            ))}
          </Section>
        </div>
      </div>
    </AppShell>
  )
}
