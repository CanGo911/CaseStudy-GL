import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

export function useCreators() {
  const [creators, setCreators] = useState([])
  const [loading, setLoading]   = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase
      .from('creators')
      .select('*')
      .order('created_at', { ascending: false })
    setCreators(data || [])
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])
  return { creators, loading, refetch: load }
}

export async function saveCreator(values, id) {
  if (id) {
    const { data, error } = await supabase.from('creators').update(values).eq('id', id).select().single()
    return { data, error }
  }
  const { data, error } = await supabase.from('creators').insert([values]).select().single()
  return { data, error }
}

export async function toggleCreator(id, active) {
  const { error } = await supabase.from('creators').update({ active }).eq('id', id)
  return !error
}
