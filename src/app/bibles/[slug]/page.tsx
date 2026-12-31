import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageIntro } from "../../components/page-intro";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { btnInk, displayMd, label, shell, textLink } from "../../components/styles";
import { VerseText } from "../../components/verse-text";
import { readVerse } from "@/lib/bible/store";
import {
    ATTRIBUTION,
    getTranslationBySlug,
    TRANSLATIONS,
} from "@/lib/bible/translations";
import { pageMetadata } from "@/lib/page-metadata";

type Params = { params: Promise<{ slug: string }> };

/** Two known slugs, so both pages are prerendered as static HTML. */
export function generateStaticParams() {
    return TRANSLATIONS.map((translation) => ({ slug: translation.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const translation = getTranslationBySlug((await params).slug);
    if (!translation) return {};
    return pageMetadata({
        title: translation.name,
        description: `${translation.blurb} Read all ${translation.verseCount.toLocaleString("en-US")} verses online.`,
        path: `/bibles/${translation.slug}`,
    });
}

/** Rendered as a definition list so the facts read the same to a screen reader. */
function facts(translation: NonNullable<ReturnType<typeof getTranslationBySlug>>) {
    return [
        ["Translation", translation.name],
        ["Language", translation.language],
        ["Text direction", "Left to right"],
        ["Source text", `${translation.source} (public domain)`],
        ["Verses", translation.verseCount.toLocaleString("en-US")],
        ["Translation ID", translation.id],
    ] as const;
}

export default async function TranslationPage({ params }: Params) {
    const translation = getTranslationBySlug((await params).slug);
    if (!translation) notFound();

    const sample = await readVerse(translation, 43, 3, 16);

    return (
        <>
            <SiteHeader />

            <main>
                <PageIntro title={translation.name}>
                    <p>{translation.blurb}</p>
                </PageIntro>

                <div className="bg-surface-muted">
                    <div className={`${shell} py-12 sm:py-16`}>
                        {sample ? (
                            <figure>
                                <blockquote className="max-w-[34ch] font-scripture text-[clamp(1.6rem,3.3vw,2.6rem)] leading-[1.35] tracking-[-0.018em]">
                                    <VerseText text={sample.text} />
                                </blockquote>
                                <figcaption className={`${label} mt-5`}>John 3:16</figcaption>
                            </figure>
                        ) : null}
                        <Link
                            className={`${btnInk} mt-8 w-full sm:w-auto`}
                            href={`/read?translation=${translation.id}`}
                        >
                            Read the {translation.name}
                        </Link>
                    </div>
                </div>

                <div className={`${shell} grid gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20`}>
                    <div className="grid content-start gap-14">
                        {translation.paraphrase ? (
                            <section>
                                <h2 className={displayMd}>This is an automated paraphrase</h2>
                                <p className="mt-4 max-w-[60ch] leading-7">
                                    The wording is generated, not independently translated. It needs
                                    editorial and theological review before it is published or preached
                                    from, and it is not a critical text.
                                </p>
                                <p className="mt-4 max-w-[60ch] text-sm leading-6 text-muted">
                                    {ATTRIBUTION}
                                </p>
                            </section>
                        ) : null}

                        <section>
                            <h2 className={displayMd}>Use it in your own app</h2>
                            <p className="mt-4 max-w-[60ch] leading-7">
                                The same text is available over a JSON API that needs no key or
                                account.
                            </p>
                            <ul className="mt-4 grid gap-1 overflow-x-auto font-mono text-sm leading-7">
                                <li>GET /api/bibles</li>
                                <li>GET /api/bibles/{translation.id}</li>
                                <li>GET /api/bibles/{translation.id}/43/3</li>
                                <li>GET /api/bibles/{translation.id}/43/3/16</li>
                            </ul>
                        </section>
                    </div>

                    <section>
                        <h2 className={displayMd}>Details</h2>
                        <dl className="mt-5 border-t border-rule">
                            {facts(translation).map(([term, value]) => (
                                <div
                                    className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] gap-4 border-b border-rule py-3.5"
                                    key={term}
                                >
                                    <dt className="text-muted">{term}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-8">
                            <Link className={textLink} href="/bibles">
                                See all translations
                            </Link>
                        </p>
                    </section>
                </div>
            </main>

            <SiteFooter />
        </>
    );
}
