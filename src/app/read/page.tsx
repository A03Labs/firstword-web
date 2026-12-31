import { Suspense } from "react";

import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { displayXl } from "../components/styles";
import { pageMetadata } from "@/lib/page-metadata";
import { BibleReader } from "./reader";

export const metadata = pageMetadata({
    // No path: the chapter being shared is in the query string.
    title: "Read the Bible online",
    description:
        "Read the King James Version, the Gen Z Bible, and the Nigerian Pidgin Bible online, chapter by chapter.",
});

export default function ReadPage() {
    return (
        <>
            <SiteHeader />

            <main className="mx-auto w-[min(46rem,calc(100%-2.5rem))] pb-20 pt-6 sm:pt-10">
                {/* The reader reads the query string, so it renders on the client; the
                    fallback holds the page open until it does. */}
                <Suspense
                    fallback={
                        <div className="min-h-screen">
                            <h1 className={displayXl}>Read the Bible</h1>
                            <p className="mt-8 text-muted">Loading the reader…</p>
                        </div>
                    }
                >
                    <BibleReader />
                </Suspense>
            </main>

            <SiteFooter />
        </>
    );
}
