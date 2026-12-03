import { createClient } from '@supabase/supabase-js';

const cleanEnv = (val?: string) =>
  val?.replace(/[\s"'`]+/g, '').trim() || undefined;

export const sanitizeSupabaseError = (msg?: string) =>
  (msg || 'Unexpected database error').replace(/sb_secret_[A-Za-z0-9_\-\s]+|eyJ[A-Za-z0-9_\-.]+/g, '[redacted-key]');

const supabaseUrl = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL);
const supabaseAnonKey = cleanEnv(
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
);
const supabaseServiceKey = cleanEnv(
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY
);

const classifyKey = (key?: string) => {
  if (!key) return 'missing';
  if (key.startsWith('eyJ')) return `jwt(${key.length})`;
  if (key.startsWith('sb_publishable_')) return `sb_publishable(${key.length})`;
  if (key.startsWith('sb_secret_')) return `sb_secret(${key.length})`;
  return `other(${key.length})`;
};

export const getSupabaseDiagnostics = () => {
  let urlHost = 'missing';
  if (supabaseUrl) {
    try {
      urlHost = new URL(supabaseUrl).host;
    } catch {
      urlHost = 'invalid-url';
    }
  }
  return {
    urlHost,
    anonKey: classifyKey(supabaseAnonKey),
    serviceKey: classifyKey(supabaseServiceKey),
  };
};

export const isSupabaseConfigured = Boolean(supabaseUrl && (supabaseServiceKey || supabaseAnonKey));
export const hasSupabaseServiceRole = Boolean(supabaseUrl && supabaseServiceKey);

// Public client for client-side reads
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey || supabaseServiceKey!)
  : null;

// Admin client for secure server-side mutations
export const supabaseAdmin = isSupabaseConfigured && supabaseServiceKey
  ? createClient(supabaseUrl!, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
  : supabase;
