export interface WaitlistEntry {
  whatsapp: string
  estate: string
  school: string
  role: 'parent' | 'driver' | 'school'
}

export interface StorageAdapter {
  insert(entry: WaitlistEntry): Promise<void>
}

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error('Supabase waitlist storage is not configured.')
  return { url: url.replace(/\/$/, ''), key }
}

/** Server-only REST adapter. Never import this module into a Client Component. */
export const storageAdapter: StorageAdapter = {
  async insert(entry) {
    const { url, key } = getSupabaseConfig()
    const headers: Record<string, string> = {
      apikey: key,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    }

    // Legacy service-role keys are JWTs and require Authorization.
    // New sb_secret_* keys are sent only as apikey.
    if (key.startsWith('eyJ')) headers.Authorization = 'Bearer ' + key

    const response = await fetch(url + '/rest/v1/waitlist_signups', {
      method: 'POST',
      headers,
      body: JSON.stringify(entry),
      cache: 'no-store',
    })

    if (response.status === 409) throw new Error('DUPLICATE')
    if (!response.ok) {
      const payload = await response.json().catch(() => null) as
        | { code?: string }
        | null
      if (payload?.code === '23505') throw new Error('DUPLICATE')
      throw new Error('Supabase insert failed (' + response.status + ').')
    }
  },
}
