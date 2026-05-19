import { useState } from 'react'
import { Plus, Search, Users, MoreHorizontal, Pencil, PowerOff } from 'lucide-react'
import { AppShell, PageHeader } from '../../components/layout/Shell'
import Badge from '../../components/ui/Badge'
import Btn from '../../components/ui/Btn'
import Modal from '../../components/ui/Modal'
import CreatorForm from '../../components/creators/CreatorForm'
import { useCreators, toggleCreator } from '../../hooks/useCreators'

const cols   = ['bg-ok/15 text-ok','bg-purple-400/15 text-purple-400','bg-info/15 text-info','bg-warn/15 text-warn','bg-err/15 text-err']
const ini    = n => n?.split(' ').map(x=>x[0]).join('').toUpperCase().slice(0,2)||'?'
const platV  = { instagram:'purple', tiktok:'err', youtube:'warn' }

function Row({ c, i, onEdit, onToggle }) {
  const [menu, setMenu] = useState(false)
  return (
    <tr className="border-b border-s3 hover:bg-s3/30 transition-colors group">
      <td className="px-5 py-3">
        <div className="flex items-center gap-3">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-2xs font-semibold shrink-0 ${cols[i%cols.length]}`}>{ini(c.name)}</div>
          <div>
            <p className="text-xs font-medium text-t1">{c.name}</p>
            <p className="text-2xs text-t3">{c.handle||'—'}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex gap-1 flex-wrap">
          {(c.niche||[]).slice(0,2).map(n => <Badge key={n}>{n}</Badge>)}
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex gap-1 flex-wrap">
          {(c.platforms||[]).map(p => <Badge key={p} variant={platV[p]||'default'}>{p}</Badge>)}
        </div>
      </td>
      <td className="px-4 py-3 text-xs font-medium text-t1">
        {c.follower_count ? `${(c.follower_count/1000).toFixed(0)}K` : '—'}
      </td>
      <td className="px-4 py-3 text-xs font-semibold text-ok">
        {c.avg_engagement ? `${c.avg_engagement}%` : '—'}
      </td>
      <td className="px-4 py-3">
        <Badge variant={c.active ? 'ok' : 'default'}>{c.active ? 'Aktiv' : 'Inaktiv'}</Badge>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(c)} className="p-1.5 rounded text-t3 hover:text-t1 hover:bg-s3 transition-colors"><Pencil size={12} strokeWidth={2} /></button>
          <div className="relative">
            <button onClick={() => setMenu(!menu)} className="p-1.5 rounded text-t3 hover:text-t1 hover:bg-s3 transition-colors"><MoreHorizontal size={12} strokeWidth={2} /></button>
            {menu && (
              <div className="absolute right-0 top-7 z-20 w-36 bg-s2 border border-s4 rounded-lg shadow-modal py-1">
                <button onClick={() => { onToggle(c); setMenu(false) }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-err hover:bg-s3 transition-colors">
                  <PowerOff size={11} strokeWidth={2} /> {c.active ? 'Deaktivieren' : 'Aktivieren'}
                </button>
              </div>
            )}
          </div>
        </div>
      </td>
    </tr>
  )
}

export default function Talents() {
  const { creators, loading, refetch } = useCreators()
  const [search, setSearch] = useState('')
  const [modal, setModal]   = useState(false)
  const [target, setTarget] = useState(null)

  const filtered = creators.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.handle?.toLowerCase().includes(search.toLowerCase())
  )

  const openEdit   = c => { setTarget(c); setModal(true) }
  const openCreate = () => { setTarget(null); setModal(true) }
  const close      = () => { setModal(false); setTarget(null) }
  const done       = () => { close(); refetch() }

  const handleToggle = async c => {
    await toggleCreator(c.id, !c.active)
    refetch()
  }

  return (
    <AppShell role="team">
      <PageHeader
        title="Talents"
        sub={`${creators.filter(c=>c.active).length} aktive Creator`}
        action={<Btn icon={Plus} onClick={openCreate}>Neuer Creator</Btn>}
      />

      <div className="p-5 space-y-4">
        {/* Search */}
        <div className="relative max-w-xs">
          <Search size={13} strokeWidth={1.75} className="absolute left-3 top-1/2 -translate-y-1/2 text-t3" />
          <input
            className="w-full bg-s2 border border-s4 text-t1 text-xs rounded-lg pl-9 pr-3 py-2 placeholder:text-t3 focus:outline-none focus:border-accent/40 transition-colors"
            placeholder="Creator suchen..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="bg-s2 border border-s3 rounded-lg overflow-hidden">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-5 h-5 border border-accent border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center py-20 gap-3">
              <div className="w-10 h-10 rounded-xl bg-s3 flex items-center justify-center">
                <Users size={18} strokeWidth={1.5} className="text-t3" />
              </div>
              <p className="text-xs text-t3">Noch keine Creator</p>
              <Btn size="xs" icon={Plus} onClick={openCreate}>Creator anlegen</Btn>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-s3">
                    {['Creator','Nische','Plattformen','Follower','Engagement','Status',''].map(h => (
                      <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-t3 uppercase tracking-wider first:pl-5">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c,i) => (
                    <Row key={c.id} c={c} i={i} onEdit={openEdit} onToggle={handleToggle} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Modal open={modal} onClose={close} title={target ? 'Creator bearbeiten' : 'Neuen Creator anlegen'} width="max-w-2xl">
        <CreatorForm initial={target} onDone={done} onCancel={close} />
      </Modal>
    </AppShell>
  )
}
