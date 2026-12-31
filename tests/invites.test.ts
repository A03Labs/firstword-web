import { describe, expect, it } from "vitest";

import { appInviteUrl, getInvitedPlan } from "@/lib/invites/plans";

describe("invitations", () => {
    it("know the app's plans by id", () => {
        expect(getInvitedPlan("bible-in-one-year")?.title).toBeTruthy();
        expect(getInvitedPlan("john-in-a-day")?.title).toBeTruthy();
    });

    it("treat an unknown id as no plan, including names every object has", () => {
        expect(getInvitedPlan("not-a-plan")).toBeUndefined();
        expect(getInvitedPlan("constructor")).toBeUndefined();
    });

    it("open the app at the invitation, with the id escaped", () => {
        expect(appInviteUrl()).toBe("bibleapp://invite");
        expect(appInviteUrl("bible-in-one-year")).toBe("bibleapp://invite/bible-in-one-year");
        expect(appInviteUrl("a/b?c")).toBe("bibleapp://invite/a%2Fb%3Fc");
    });
});
