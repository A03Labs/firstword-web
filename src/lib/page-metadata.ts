import type { Metadata } from "next";

const imageAlt = "FirstWord: Bible & Devotional";

type PageMetadata = {
    title: string;
    description: string;
    /**
     * Site path of the page. Leave it out when the query string decides what the page
     * shows: scrapers treat `og:url` as the real address, so naming the bare path would
     * send people who tap the shared link to the wrong place.
     */
    path?: string;
};

/**
 * A page's title and description, repeated in the tags that messaging apps and social
 * networks read when its link is shared.
 *
 * A page that sets only `title` and `description` inherits the layout's `openGraph` and
 * is shared as if it were the homepage. One that sets `openGraph` replaces the layout's
 * whole, so the site name and image are named again here.
 */
export function pageMetadata({ title, description, path }: PageMetadata): Metadata {
    const image = (url: string) => ({ url, width: 1200, height: 630, alt: imageAlt });

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            ...(path && { url: path }),
            siteName: "FirstWord",
            type: "website",
            images: image("/opengraph-image.png"),
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: image("/twitter-image.png"),
        },
    };
}
