import { appInviteUrl, type InvitedPlan } from "@/lib/invites/plans";

import { PageIntro } from "./page-intro";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { StoreBadges } from "./store-badges";
import { btnInk, displayMd, shell } from "./styles";

/**
 * The page behind a link shared from the app's "Invite a friend".
 *
 * Installing from a store loses the invitation, so the steps say to come back here:
 * the second button is what tells the app which plan it was.
 */
export function Invitation({ planId, plan }: { planId?: string; plan?: InvitedPlan }) {
    return (
        <>
            <SiteHeader />

            <main>
                <PageIntro title={plan ? plan.title : "Read the Bible with a friend"}>
                    <p>
                        {plan
                            ? `A friend wants to read this plan with you on FirstWord. ${plan.description}`
                            : "A friend wants to read with you on FirstWord, a Bible, devotional, prayer, and focus app."}
                    </p>
                </PageIntro>

                <ol className={`${shell} grid gap-5 pb-20 sm:pb-28 lg:grid-cols-2`}>
                    <li className="flex flex-col bg-surface-muted p-6 sm:p-9">
                        <h2 className={displayMd}>1. Get the app</h2>
                        <p className="mb-7 mt-3 max-w-[44ch] leading-7 text-muted">
                            Install FirstWord on the phone you want to read on.
                        </p>
                        <StoreBadges tone="ink" className="mt-auto" />
                    </li>
                    <li className="flex flex-col bg-surface-muted p-6 sm:p-9">
                        <h2 className={displayMd}>2. Open your invitation</h2>
                        <p className="mb-7 mt-3 max-w-[44ch] leading-7 text-muted">
                            Once FirstWord is installed, come back to this page and open it from here.
                        </p>
                        <a
                            className={`${btnInk} mt-auto w-full sm:w-auto sm:self-start`}
                            href={appInviteUrl(planId)}
                        >
                            Open in FirstWord
                        </a>
                    </li>
                </ol>
            </main>

            <SiteFooter />
        </>
    );
}
