import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './endpoints'

const url = SUPABASE_URL
const key = SUPABASE_ANON_KEY

if (!url || !key) {
  console.error('[Supabase] Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY — realtime features will be disabled')
}

export const supabase = createClient(url ?? 'https://placeholder.supabase.co', key ?? 'placeholder-anon-key')
