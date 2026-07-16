import { createServiceClient } from "@majico-xyz/supabase";
/**
 * Returns distinct logo template IDs that have been exported (Pro export), platform-wide.
 * Uses the service-role client so aggregation stays correct under RLS on `exported_logos`
 * (users may only read their own rows directly). Call only from trusted server routes.
 */
export async function getExportedLogoTemplateIds() {
    const supabase = createServiceClient();
    if (!supabase)
        return [];
    const { data, error } = await supabase
        .from("exported_logos")
        .select("logo_template_id");
    if (error)
        return [];
    const ids = (data ?? []).map((r) => r.logo_template_id).filter(Boolean);
    return [...new Set(ids)];
}
