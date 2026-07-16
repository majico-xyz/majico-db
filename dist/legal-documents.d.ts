import type { SupabaseClient } from "@supabase/supabase-js";
export type LegalDocumentType = "terms_of_use" | "privacy_policy" | "cookie_policy";
export interface LegalDocumentRow {
    id: string;
    type: LegalDocumentType;
    version: number;
    effective_date: string;
    title: string | null;
    content_html: string | null;
    created_at: string;
    updated_at: string;
}
/**
 * Fetch the most recent published legal document for a given type.
 * Ordering is by effective_date (desc) and then created_at (desc) as tie-breaker.
 */
export declare function getLatestLegalDocument(supabase: SupabaseClient, type: LegalDocumentType): Promise<LegalDocumentRow | null>;
