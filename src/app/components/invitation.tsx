import { appInviteUrl, type InvitedPlan } from "@/lib/invites/plans";

import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { StoreBadges } from "./store-badges";
import { btnInk, displayLg, displayMd, eyebrowOnInk, ledeOnInk, shell } from "./styles";

/**
 * The page behind a link shared from the app's "Invite a friend".
 *
 * Installing from a store loses the invitation, so the steps say to come back here:
 * the second button is what tells the app which plan it was.
 */
export function Invitation({ planId, plan }: { planId?: string; plan?: InvitedPlan }) {
    return (
        <>
            <SiteHeader>
                <div className="pb-14 pt-8 sm:pb-20 sm:pt-12">
                    <p className={eyebrowOnInk}>You’re invited</p>
                    <h1 className={`${displayLg} mt-5 max-w-[18ch]`}>
                        {plan ? plan.title : "Read the Bible with a friend."}
                    </h1>
                    <p className={`${ledeOnInk} mt-7 max-w-[52ch]`}>
                        {plan
                            ? `A friend wants to read this plan with you on FirstWord. ${plan.description}`
                            : "A friend wants to read with you on FirstWord, a Bible, devotional, prayer, and focus app."}
                    </p>
                </div>
            </SiteHeader>

            <main className={`${shell} py-12 sm:py-16`}>
                <ol className="grid max-w-[68ch] gap-12">
                    <li>
                        <h2 className={displayMd}>1. Get the app</h2>
                        <StoreBadges tone="ink" className="mt-5" />
                    </li>
                    <li>
                        <h2 className={displayMd}>2. Open your invitation</h2>
                        <p className="mt-4 text-base leading-7 text-muted">
                            Once FirstWord is installed, come back to this page and open it from
                            here.
                        </p>
                        <a className={`${btnInk} mt-5 w-full sm:w-auto`} href={appInviteUrl(planId)}>
                            Open in FirstWord
                        </a>
                    </li>
                </ol>
            </main>

            <SiteFooter />
        </>
    );
}
