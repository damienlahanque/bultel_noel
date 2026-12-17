import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const envSimulationMode =
  (import.meta.env.VITE_SIMULATION_MODE as string | undefined)?.trim().toLowerCase() === 'true';

function isUrlSimulationMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const sim = params.get('simulation') ?? params.get('demo');
    return sim === '1' || sim === 'true';
  } catch {
    return false;
  }
}

export const isSimulationMode = envSimulationMode || isUrlSimulationMode();

export const isSupabaseConfigured =
  !isSimulationMode &&
  Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      !supabaseUrl.includes('votre-projet') &&
      !supabaseAnonKey.includes('votre-cle')
  );

let activeSessionToken: string | null = null;
let cachedClient: SupabaseClient | null = null;

function buildClient(token: string | null): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) return null;
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      headers: token ? { 'x-couple-session': token } : {},
    },
  });
}

export function setSupabaseSessionToken(token: string | null): void {
  if (activeSessionToken === token && cachedClient !== null) return;
  activeSessionToken = token;
  cachedClient = buildClient(token);
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!cachedClient) {
    cachedClient = buildClient(activeSessionToken);
  }
  return cachedClient;
}
