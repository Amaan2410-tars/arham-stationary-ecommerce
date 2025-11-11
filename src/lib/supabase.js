import { createClient } from '@supabase/supabase-js'
import mockSupabaseClient from './mockSupabase.js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const useMock = import.meta.env.VITE_USE_MOCK === 'true' || !supabaseUrl || !supabaseAnonKey

// Use mock Supabase if environment variables are missing or VITE_USE_MOCK is set to true
let supabase

if (useMock) {
  console.log('🔧 Using Mock Supabase - Running in local mode without Supabase connection')
  supabase = mockSupabaseClient
  
  // Add a banner to indicate mock mode
  if (typeof window !== 'undefined') {
    console.log('%c⚠️ MOCK MODE ACTIVE', 'color: orange; font-size: 20px; font-weight: bold;')
    console.log('All data is stored in localStorage. No Supabase connection required.')
    console.log('To use real Supabase, set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local')
  }
} else {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey)
    console.log('✅ Using Real Supabase')
  } catch (error) {
    console.warn('Failed to initialize Supabase, falling back to mock mode:', error)
    supabase = mockSupabaseClient
  }
}

export { supabase }
export default supabase

