import type { Metadata } from "next";

import { Invitation } from "../components/invitation";

const title = "Read the Bible with a friend";
const description = "A friend invited you to read with them on FirstWord.";

export const metadata: Metadata = {
    title,
    description,
    robots: { index: false },
    // Named again because a page's own `openGraph` replaces the layout's, image included.
    openGraph: {
        title,
        description,
        url: "/invite",
        siteName: "FirstWord",
        type: "website",
        images: "/opengraph-image.png",
    },
    twitter: { card: "summary_large_image", title, description, images: "/twitter-image.png" },
};

export default function InvitePage() {
    return <Invitation />;
}
