/**
 * Single source of truth for the Claude model used across the app.
 *
 * claude-sonnet-5-5 = Claude Sonnet 5.5 — $2/$10 per MTok, supported until ≥ Sep 2027.
 * Migrated 2026-11-30 from claude-sonnet-4-5 (Sonnet 4.5), which Anthropic retired that day.
 *
 * 5.x-family call-site requirements (already applied at every call site):
 *   - NO temperature/top_p/top_k — the 5.x family rejects sampling params with a 400.
 *   - thinking: { type: "between_tools" } on tool-less calls — Sonnet 5.5 cannot fully
 *     disable thinking (thinking.types.disabled is unsupported), but with no tools this
 *     suppresses up-front thinking, matching the old no-thinking behavior and keeping
 *     thinking tokens from eating small max_tokens budgets.
 *
 * To change models, edit ONLY this constant — never hardcode a model string in a call
 * site. Verify any new ID against Anthropic's live Models API before changing it; do not
 * invent IDs (a prior session once invented a nonexistent "claude-sonnet-4-6").
 */
export const CLAUDE_MODEL = "claude-sonnet-5-5";
