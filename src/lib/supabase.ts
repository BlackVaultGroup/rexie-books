import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** Null until both VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set. */
export const supabase: SupabaseClient | null =
  url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

export type SubscribeResult = 'ok' | 'duplicate' | 'unavailable' | 'error';

/** Adds one person to the `subscribers` table. */
export async function subscribe(firstName: string, email: string): Promise<SubscribeResult> {
  if (!supabase) return 'unavailable';
  try {
    const { error } = await supabase
      .from('subscribers')
      .insert({ first_name: firstName.trim(), email: email.trim().toLowerCase() });
    if (!error) return 'ok';
    // 23505 = unique violation: this email is already on the list.
    return error.code === '23505' ? 'duplicate' : 'error';
  } catch {
    return 'error';
  }
}

export type CommentResult = 'ok' | 'unavailable' | 'error';

/** Adds one anonymous comment to the `comments` table. Stores the text only. */
export async function sendComment(message: string): Promise<CommentResult> {
  if (!supabase) return 'unavailable';
  try {
    const { error } = await supabase.from('comments').insert({ message: message.trim() });
    return error ? 'error' : 'ok';
  } catch {
    return 'error';
  }
}
