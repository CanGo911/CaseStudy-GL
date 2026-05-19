import { useState } from 'react'
import Field from '../ui/Field'
import Btn from '../ui/Btn'
import { saveCreator } from '../../hooks/useCreators'

const PLATFORMS = ['instagram', 'tiktok', 'youtube']
const NICHES    = ['fitness', 'beauty', 'lifestyle', 'food', 'fashion', 'travel', 'business']
const FORMATS   = ['reels', 'stories', 'posts', 'shorts', 'videos']

function Tags({ label, options, value, onChange }) {
  const toggle = v => onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v])
  return (
    <div>
      <p className="text-xs font-medium text-t2 mb-1.5">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map(o => (
          <button key={o} type="button" onClick={() => toggle(o)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all font-medium capitalize
              ${value.includes(o) ? 'bg-accent/15 border-accent/30 text-accent' : 'bg-s2 border-s4 text-t3 hover:text-t2 hover:border-s5'}`}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

const blank = { name:'', handle:'', bio_summary:'', target_audience:'', tone_of_voice:'', follower_count:'', avg_engagement:'', platforms:[], niche:[], content_formats:[], active:true }

export default function CreatorForm({ initial, onDone, onCancel }) {
  const [form, set] = useState(initial || blank)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState(null)

  const upd = (k, v) => set(p => ({ ...p, [k]: v }))

  const submit = async e => {
    e.preventDefault()
    if (!form.name.trim()) { setErr('Name ist Pflichtfeld'); return }
    setLoading(true)
    const payload = { ...form,
      follower_count:  form.follower_count  ? parseInt(form.follower_count)    : null,
      avg_engagement:  form.avg_engagement  ? parseFloat(form.avg_engagement)  : null,
    }
    const { data, error } = await saveCreator(payload, initial?.id)
    setLoading(false)
    if (error) { setErr(error.message); return }
    onDone?.(data)
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {err && <p className="text-xs text-err bg-err/10 border border-err/20 rounded-lg px-3 py-2">{err}</p>}

      <div className="grid grid-cols-2 gap-3">
        <Field label="Name *" placeholder="Lena Braun" value={form.name} onChange={e => upd('name', e.target.value)} />
        <Field label="Handle" placeholder="@lenabraun.fit" value={form.handle} onChange={e => upd('handle', e.target.value)} />
      </div>

      <Tags label="Plattformen" options={PLATFORMS} value={form.platforms} onChange={v => upd('platforms', v)} />
      <Tags label="Nische" options={NICHES} value={form.niche} onChange={v => upd('niche', v)} />
      <Tags label="Content Formate" options={FORMATS} value={form.content_formats} onChange={v => upd('content_formats', v)} />

      <div className="grid grid-cols-2 gap-3">
        <Field label="Zielgruppe" placeholder="Frauen 18–30, DE" value={form.target_audience} onChange={e => upd('target_audience', e.target.value)} />
        <Field label="Tone of Voice" placeholder="authentic, funny" value={form.tone_of_voice} onChange={e => upd('tone_of_voice', e.target.value)} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Follower gesamt" type="number" placeholder="280000" value={form.follower_count} onChange={e => upd('follower_count', e.target.value)} />
        <Field label="Ø Engagement %" type="number" step="0.1" placeholder="7.4" value={form.avg_engagement} onChange={e => upd('avg_engagement', e.target.value)} />
      </div>

      <Field
        label="AI Bio Summary"
        hint="Wird als Kontext für AI-Prompts genutzt"
        textarea
        rows={3}
        placeholder="Lena ist eine Fitness-Creator aus München mit Fokus auf Pilates und Clean Eating..."
        value={form.bio_summary}
        onChange={e => upd('bio_summary', e.target.value)}
      />

      <div className="flex justify-end gap-2 pt-2 border-t border-s4">
        <Btn variant="ghost" onClick={onCancel}>Abbrechen</Btn>
        <Btn type="submit" loading={loading}>{initial ? 'Speichern' : 'Creator anlegen'}</Btn>
      </div>
    </form>
  )
}
