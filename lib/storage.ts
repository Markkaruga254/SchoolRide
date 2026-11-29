export interface WaitlistEntry {
  whatsapp:     string
  estate:       string
  school:       string
  role:         string
  consent:      boolean
  submitted_at: string
}

export interface StorageAdapter {
  insert(entry: WaitlistEntry): Promise<void>
}

/** In-memory set so duplicates are caught within the same server process */
const submitted = new Set<string>()

/** Local stub — logs to console; replace with Supabase adapter when keys are available */
const localStub: StorageAdapter = {
  async insert(entry) {
    if (submitted.has(entry.whatsapp)) throw new Error('DUPLICATE')
    submitted.add(entry.whatsapp)
    console.log('[Waitlist stub] New entry:', JSON.stringify(entry, null, 2))
  },
}

/*
  To switch adapters later:
    import { supabaseAdapter } from './supabaseAdapter'
    export const storageAdapter: StorageAdapter =
      process.env.SUPABASE_SERVICE_ROLE_KEY ? supabaseAdapter : localStub
*/
export const storageAdapter: StorageAdapter = localStub
