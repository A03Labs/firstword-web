import { readVerse } from "@/lib/bible/store";
import { ATTRIBUTION, TRANSLATIONS } from "@/lib/bible/translations";

import { FocusRings } from "./components/focus-rings";
import { MarkedPassage, type Edition } from "./components/marked-passage";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { StoreBadges } from "./components/store-badges";
import { band, displayLg, displayMd, displayXl, lede, ledeOnInk, shell } from "./components/styles";
import { SAMPLE_REFERENCE, TranslationList } from "./components/translation-list";

/** Matthew 5:14–16 in every edition, read from the same files the API serves. */
async function heroEditions(): Promise<Edition[]> {
    return Promise.all(
        TRANSLATIONS.map(async (translation) => {
            const verses = await Promise.all(
                [14, 15, 16].map((verse) => readVerse(translation, 40, 5, verse)),
            );
            return {
                id: translation.id,
                name: translation.shortName,
                verses: verses.filter((verse) => verse !== null),
            };
        }),
    );
}

export default async function Home() {
    return (
        <>
            <SiteHeader />

            <main>
                {/* The passage runs off the right edge like a page held open; the text
                    column keeps to the same left margin as everything else. */}
                <section className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
                    <div className="flex flex-col justify-center px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16 lg:py-24 lg:pl-[max(2rem,calc((100vw-1200px)/2))] lg:pr-14">
                        <h1 className={displayXl}>Make room for the Word.</h1>
                        <p className={`${lede} mt-7 max-w-[34ch]`}>
                            FirstWord is a Bible, devotional, prayer, and focus app for a quieter kind
                            of attention.
                        </p>
                        <div className="mt-9 scroll-mt-6" id="download">
                            <StoreBadges tone="ink" />
                        </div>
                    </div>
                    <div className="flex items-center bg-surface-muted px-5 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 lg:pr-[max(2rem,calc((100vw-1200px)/2))]">
                        <MarkedPassage editions={await heroEditions()} reference="Matthew 5:14–16" />
                    </div>
                </section>

                <section className={`${shell} ${band}`}>
                    <h2 className={`${displayLg} max-w-[17ch]`}>
                        Attention is a place you can return to.
                    </h2>
                    <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-2 lg:gap-20">
                        <div>
                            <h3 className={displayMd}>Read without the noise</h3>
                            <p className={`${lede} mt-3 max-w-[42ch]`}>
                                A focused Bible reader that gives the words room to stay with you.
                            </p>
                        </div>
                        <div>
                            <h3 className={displayMd}>Keep what you notice</h3>
                            <p className={`${lede} mt-3 max-w-[42ch]`}>
                                Save notes, prayers, highlights, and reflections as you move through
                                Scripture.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={`${shell} pb-16 sm:pb-24 lg:pb-28`}>
                    <h2 className={`${displayLg} max-w-[17ch]`}>Read it the way you talk.</h2>
                    <p className={`${lede} mt-6 max-w-[54ch]`}>
                        Every edition is free to read here in your browser, with no account. This is{" "}
                        {SAMPLE_REFERENCE} in each.
                    </p>
                    <div className="mt-12">
                        <TranslationList />
                    </div>
                    <p className="mt-7 max-w-[75ch] text-sm leading-6 text-muted">{ATTRIBUTION} The King James Version is a separate public-domain text, shown unaltered.</p>
                </section>

                <section className="bg-ink-panel text-on-ink">
                    <div
                        className={`${shell} ${band} grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20`}
                    >
                        <div>
                            <h2 className={displayLg}>Put the phone down. Keep the promise.</h2>
                            <p className={`${ledeOnInk} mt-7 max-w-[44ch]`}>
                                In Focus mode, choose a reading or devotional session, set the time, and
                                let FirstWord make the space around it quieter.
                            </p>
                            <StoreBadges className="mt-9" tone="paper" />
                        </div>
                        <FocusRings />
                    </div>
                </section>
            </main>

            <SiteFooter />
        </>
    );
}
