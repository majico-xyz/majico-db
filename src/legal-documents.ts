import type { SupabaseClient } from "@supabase/supabase-js";

export type LegalDocumentType =
  "terms_of_use" | "privacy_policy" | "cookie_policy";

export interface LegalDocumentRow {
  id: string;
  type: LegalDocumentType;
  version: number;
  effective_date: string; // ISO date (YYYY-MM-DD)
  title: string | null;
  content_html: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Fetch the most recent published legal document for a given type.
 * Ordering is by effective_date (desc) and then created_at (desc) as tie-breaker.
 */
export async function getLatestLegalDocument(
  supabase: SupabaseClient,
  type: LegalDocumentType
): Promise<LegalDocumentRow | null> {
  const { data, error } = await supabase
    .from("legal_documents")
    .select("*")
    .eq("type", type)
    .order("effective_date", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle<LegalDocumentRow>();

  if (error) {
    // For now, fail soft and fall back to static content.
    return null;
  }

  return data ?? null;
}
