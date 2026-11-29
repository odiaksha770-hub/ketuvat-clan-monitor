import "server-only"

import { createClient as createSupabaseClient, type SupabaseClient } from "@supabase/supabase-js"

let serverClient: SupabaseClient | undefined

function readRequiredEnv(name: "SUPABASE_URL" | "SUPABASE_SECRET_KEY"): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Environment variable ${name} belum diatur. Tambahkan di pengaturan Vars proyek.`)
  }
  return value
}

/**
 * Supabase client khusus server yang memakai secret key.
 * Secret key melewati Row Level Security, jadi hanya panggil dari Server Components,
 * Route Handlers, atau Server Actions yang sudah memverifikasi akses pengguna.
 */
export function createClient(): SupabaseClient {
  if (serverClient) return serverClient

  serverClient = createSupabaseClient(readRequiredEnv("SUPABASE_URL"), readRequiredEnv("SUPABASE_SECRET_KEY"), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })

  return serverClient
}
