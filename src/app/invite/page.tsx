import type { Metadata } from "next";

import { pageMetadata } from "@/lib/page-metadata";

import { Invitation } from "../components/invitation";

export const metadata: Metadata = {
    ...pageMetadata({
        title: "Read the Bible with a friend",
        description: "A friend invited you to read with them on FirstWord.",
        path: "/invite",
    }),
    robots: { index: false },
};

export default function InvitePage() {
    return <Invitation />;
}
