/**
 * Returns distinct logo template IDs that have been exported (Pro export), platform-wide.
 * Uses the service-role client so aggregation stays correct under RLS on `exported_logos`
 * (users may only read their own rows directly). Call only from trusted server routes.
 */
export declare function getExportedLogoTemplateIds(): Promise<string[]>;
