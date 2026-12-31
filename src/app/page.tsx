import Link from "next/link";

import { readVerse } from "@/lib/bible/store";
import { ATTRIBUTION, TRANSLATIONS } from "@/lib/bible/translations";

import { FocusRings } from "./components/focus-rings";
import { MarkedPassage, type Edition } from "./components/marked-passage";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { StoreBadges } from "./components/store-badges";
import { band, btnInk, displayLg, displayMd, displayXl, lede, ledeOnInk, shell } from "./components/styles";
import { SAMPLE_REFERENCE, TranslationList } from "./components/translation-list";

/** How Focus mode works, in the order a new reader meets it. */
const focusFacts = [
    {
        title: "Choose your apps",
        text: "Set aside the ones that take your attention. Everything else on your phone works as usual.",
    },
    {
        title: "Set the rhythm",
        text: "Your chosen apps lock through the day at the pace you pick, or right now if you need it.",
    },
    {
        title: "Open them with Scripture",
        text: "There is no countdown to wait out. A verse, a reflection, and a prayer lift the lock.",
    },
    {
        title: "Step away if you must",
        text: "When something can’t wait and you have an emergency unlock left, it opens your apps for 15 minutes.",
    },
];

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
            {/* Focus mode leads: it is the reason the app exists. */}
            <div className="bg-ink-panel text-on-ink">
                <SiteHeader />
            </div>

            <main>
                <div className="bg-ink-panel text-on-ink">
                    <section
                        className={`${shell} flex flex-col items-center pb-20 pt-14 text-center sm:pb-28 sm:pt-24`}
                    >
                        <h1 className={`${displayXl} max-w-[13ch]`}>The Word first. Then your phone.</h1>
                        <p className={`${ledeOnInk} mt-7 max-w-[52ch] text-pretty`}>
                            Focus mode locks the apps that take your attention, and holds them until you
                            have spent time with God. FirstWord brings it together with your Bible,
                            devotionals, and prayer.
                        </p>
                        <div className="mt-10 w-full scroll-mt-6 sm:w-auto" id="download">
                            <StoreBadges tone="paper" />
                        </div>
                    </section>
                    <section
                        aria-label="How Focus mode works"
                        className={`${shell} grid gap-x-10 gap-y-9 pb-16 sm:grid-cols-2 sm:pb-24 lg:grid-cols-4`}
                    >
                        {focusFacts.map(({ title, text }) => (
                            <div key={title}>
                                <h2 className="text-lg font-semibold tracking-[-0.02em]">{title}</h2>
                                <p className="mt-2 leading-7 text-on-ink-muted">{text}</p>
                            </div>
                        ))}
                    </section>
                </div>

                {/* The passage runs off the right edge like a page held open; the text
                    column keeps to the same left margin as everything else. */}
                <section className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
                    <div className="flex flex-col items-start justify-center px-5 py-16 sm:px-8 sm:py-20 lg:py-24 lg:pl-[max(2rem,calc((100vw-1200px)/2))] lg:pr-14">
                        <h2 className={displayLg}>Make room for the Word.</h2>
                        <p className={`${lede} mt-6 max-w-[38ch]`}>
                            With the noise set aside, there is space to read slowly and mark what stays
                            with you. Try it on this page.
                        </p>
                        <Link className={`${btnInk} mt-8`} href="/read">
                            Read the Bible online
                        </Link>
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
                                Want an unbroken stretch? Start a quiet time and choose how long. Your
                                apps stay locked until the timer ends, with soft music if you want it.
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
