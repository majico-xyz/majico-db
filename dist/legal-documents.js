/**
 * Fetch the most recent published legal document for a given type.
 * Ordering is by effective_date (desc) and then created_at (desc) as tie-breaker.
 */
export async function getLatestLegalDocument(supabase, type) {
    const { data, error } = await supabase
        .from("legal_documents")
        .select("*")
        .eq("type", type)
        .order("effective_date", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
    if (error) {
        // For now, fail soft and fall back to static content.
        return null;
    }
    return data ?? null;
}
