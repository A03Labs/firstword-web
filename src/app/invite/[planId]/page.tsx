import type { Metadata } from "next";

import { getInvitedPlan } from "@/lib/invites/plans";
import { pageMetadata } from "@/lib/page-metadata";

import { Invitation } from "../../components/invitation";

type Params = { params: Promise<{ planId: string }> };

/** What a messaging app shows under the link, so it names the plan. */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { planId } = await params;
    const plan = getInvitedPlan(planId);
    const title = plan ? `Read “${plan.title}” with a friend` : "Read the Bible with a friend";
    const description = plan?.description ?? "A friend invited you to read with them on FirstWord.";

    return {
        ...pageMetadata({ title, description, path: `/invite/${encodeURIComponent(planId)}` }),
        robots: { index: false },
    };
}

export default async function PlanInvitePage({ params }: Params) {
    const { planId } = await params;
    return <Invitation planId={planId} plan={getInvitedPlan(planId)} />;
}
