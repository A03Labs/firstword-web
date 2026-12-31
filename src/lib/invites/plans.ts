import plans from "./plans.json";

export type InvitedPlan = { title: string; description: string };

const PLANS = new Map<string, InvitedPlan>(Object.entries(plans));

/**
 * The plan an invitation names, or undefined when this list doesn't have it.
 *
 * `plans.json` is a copy of the titles in the mobile app's catalogue, so it can fall
 * behind. An unknown plan is therefore not an error: the page drops to a general
 * invitation, and its button still opens the right plan in the app.
 */
export function getInvitedPlan(planId: string): InvitedPlan | undefined {
    return PLANS.get(planId);
}

/** The app's own link for an invitation. Encoded, because the id comes from the URL. */
export function appInviteUrl(planId?: string): string {
    return planId ? `bibleapp://invite/${encodeURIComponent(planId)}` : "bibleapp://invite";
}
