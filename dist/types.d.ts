/** Database types for Supabase tables (projects, briefs, jobs). */
export type JobType = "niche_research" | "archetype_suggestion" | "iterate_palette" | "iterate_logo" | "iterate_archetype" | "brand_regen" | "logo_batch" | "logo_refine" | "logo_lockups" | "gtm_strategy" | "gtm_jtbd_regen" | "gtm_role_research" | "content_topic_research" | "content_strategy" | "content_templates" | "content_plan" | "guidelines" | "compile_design_system" | "creative_batch" | "creative_hero" | "creative_refine"
/** Stitch-format DESIGN.md manifest from project tokens (worker). */
 | "studio_design_md"
/** Agent handoff BRAND.md manifest from brand profile (worker). */
 | "studio_brand_md"
/** Studio rail: single-field LLM suggest (worker; route awaits Bull result). */
 | "studio_rail_suggest_field"
/** Studio rail: brief batch LLM suggest (worker; route awaits Bull result). */
 | "studio_rail_suggest_brief_batch"
/** Studio rail: competitive density scan for score idea (worker; route awaits Bull result). */
 | "studio_rail_score_brief_market"
/** Deep SERP research for blog concepts (klaut API / fallback search). */
 | "blog_deep_research"
/** LLM whole-article outline from research dossier (worker). */
 | "blog_article_outline"
/** LLM single-section draft for blog generator (worker). */
 | "blog_article_section"
/** Import brand context from GitHub/GitLab repo (worker). */
 | "repo_import"
/** Push landing bundle to git remote (worker). */
 | "git_publish"
/** Asset harness: ResearchLayer + skill backend dispatch (worker). */
 | "asset_harness";
export type JobStatus = "pending" | "queued" | "processing" | "completed" | "failed" | "cancelled";
export interface Project {
    id: string;
    user_id: string | null;
    name: string | null;
    pro_unlocked: boolean;
    testimonial_pro_granted_at?: string | null;
    archetype_changes_used: number;
    logo_rerolls_used: number;
    logo_batches_generated?: number;
    palette_rerolls_used: number;
    created_at: string;
    updated_at: string;
    /** Set on creation, never cleared; used for free-tier 3-project cap. */
    created_by_user_id?: string | null;
    /** Set when user deletes the project (soft-delete, row anonymized). */
    deleted_at?: string | null;
    /** Latest GTM blueprint + JTBD canvas for this project (see supabase/migrations/037_project_gtm_blueprint.sql). */
    gtm_blueprint?: Record<string, unknown> | null;
    /** Snapshot of researched GTM roles (queries + candidate job titles) for this project. */
    gtm_role_research_snapshot?: Record<string, unknown> | null;
    /** Primary job performer / buyer role selected for GTM and JTBD (e.g. "Head of Growth"). */
    gtm_primary_role?: string | null;
    /** Qualitative intel about the chosen GTM role: ease of entry for new tools and approximate market size. */
    gtm_role_market_snapshot?: Record<string, unknown> | null;
    /** Optional Figma-style studio board (React Flow snapshot). See migration 079_project_studio_canvas.sql. */
    studio_canvas?: Record<string, unknown> | null;
    /** Studio agent rail timeline (migration 080_project_studio_agent_history.sql). */
    studio_agent_history?: unknown;
    /**
     * Bumped on each `studio_agent_history` write for optimistic locking (migration
     * 107_project_studio_agent_history_rev.sql).
     */
    studio_agent_history_rev?: number;
    /** Guided brief-generation UX state (migration 106_project_studio_guidance.sql). */
    studio_guidance?: Record<string, unknown> | null;
    /** Per–studio-flow selected logo SVG (migration 084). Legacy selection remains in `logo_svg`. */
    logo_svg_by_flow?: Record<string, string> | null;
    /** Asset dependency ledger (migration 137). */
    asset_deps_json?: Record<string, unknown> | null;
    /** Onboarding path (migration 121). */
    agent_path?: "brief_first" | "repo_import" | "agent_bootstrap";
    /** completedSteps, skippedSteps, entryRepo, publishTarget (migration 121). */
    path_state?: Record<string, unknown> | null;
}
export interface Brief {
    id: string;
    project_id: string;
    product_name: string | null;
    one_liner: string | null;
    audience: string | null;
    niche_keywords: string[] | null;
    goals: string | null;
    constraints: string | null;
    raw: Record<string, unknown> | null;
    created_at: string;
}
export interface Job {
    id: string;
    project_id: string;
    type: JobType;
    status: JobStatus;
    result: Record<string, unknown> | null;
    error: string | null;
    created_at: string;
    updated_at: string;
}
export interface Testimonial {
    id: string;
    project_id: string;
    user_id: string;
    text: string;
    display_name: string | null;
    rating: number | null;
    created_at: string;
    trustpilot_invite_sent_at: string | null;
}
