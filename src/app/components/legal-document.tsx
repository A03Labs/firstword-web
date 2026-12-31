import type { Metadata } from "next";
import Link from "next/link";

import { formatLastUpdated } from "@/lib/legal/documents";
import { sectionAnchor, type Block, type Inline, type LegalDocument } from "@/lib/legal/types";
import { pageMetadata } from "@/lib/page-metadata";

import { PageIntro } from "./page-intro";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { displayMd, shell } from "./styles";

/**
 * Prose styling for the document body, applied once on the container as
 * arbitrary descendant variants rather than repeated on every block.
 * Note these descendant rules outrank a plain utility on the child itself, so
 * anything that needs to differ (the pull-quote) uses a non-<p> element.
 */
const prose = [
    "[&_p]:mb-4 [&_p]:text-base [&_p]:leading-[1.75] [&_p:last-child]:mb-0",
    "[&_ul]:mt-2 [&_ul]:mb-5 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-1.5 [&_ul]:pl-5",
    "[&_li]:text-base [&_li]:leading-[1.75] marker:text-muted",
    "[&_h3]:mt-8 [&_h3]:mb-2.5 [&_h3]:text-lg [&_h3]:font-semibold",
    "[&_strong]:font-bold",
    "[&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-1",
].join(" ");

export function legalMetadata(document: LegalDocument): Metadata {
    const { title, description, path } = document;
    return pageMetadata({ title, description, path });
}

function InlineContent({ inline }: { inline: Inline }) {
    switch (inline.type) {
        case "text":
            return inline.text;
        case "strong":
            return <strong>{inline.text}</strong>;
        case "link":
            return inline.href.startsWith("/") ? (
                <Link href={inline.href}>{inline.text}</Link>
            ) : (
                <a href={inline.href}>{inline.text}</a>
            );
        case "lineBreak":
            return <br />;
    }
}

function BlockContent({ block }: { block: Block }) {
    switch (block.type) {
        case "paragraph":
            return (
                <p>
                    {block.content.map((inline, index) => (
                        <InlineContent inline={inline} key={index} />
                    ))}
                </p>
            );
        case "heading":
            return <h3>{block.text}</h3>;
        case "list":
            return (
                <ul>
                    {block.items.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            );
        case "quote":
            return (
                <blockquote className="my-6 text-xl font-medium leading-[1.5]">
                    {block.text}
                </blockquote>
            );
    }
}

/**
 * The Terms of Use and Privacy Policy pages. The copy comes from
 * `src/lib/legal`, the same data `GET /api/legal/:document` serves.
 */
export function LegalDocumentPage({ document }: { document: LegalDocument }) {
    return (
        <>
            <SiteHeader />

            <main>
                <PageIntro title={document.title}>
                    <p>{document.lede}</p>
                    <p className="mt-5 text-base">
                        Last updated {formatLastUpdated(document.lastUpdated)}
                    </p>
                </PageIntro>

                <div
                    className={`${shell} grid items-start gap-12 pb-20 pt-2 sm:pb-28 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-20`}
                >
                    {/* 20-30 sections is too many to scan by scrolling, so this is the way in. */}
                    <nav
                        aria-label={`${document.title[0]}${document.title.slice(1).toLowerCase()} contents`}
                        className="bg-surface-muted p-5 sm:p-6 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto"
                    >
                        <p className="mb-2 font-semibold">On this page</p>
                        <ol className="grid list-none gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
                            {document.sections.map(({ number, title }) => (
                                <li key={number}>
                                    <a
                                        className="grid grid-cols-[1.75rem_minmax(0,1fr)] py-1.5 text-sm leading-5 text-muted no-underline underline-offset-4 hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                                        href={`#${sectionAnchor(number)}`}
                                    >
                                        <span className="tabular-nums">{number}</span>
                                        <span>{title}</span>
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>

                    <div className={`min-w-0 max-w-[68ch] ${prose}`}>
                        {document.sections.map(({ number, title, blocks }) => (
                            <section
                                className="scroll-mt-8 pb-14 last:pb-0"
                                id={sectionAnchor(number)}
                                key={number}
                            >
                                {/* Numbered because the documents are cited by section. */}
                                <h2 className={`${displayMd} mb-4`}>
                                    {number}. {title}
                                </h2>
                                {blocks.map((block, index) => (
                                    <BlockContent block={block} key={index} />
                                ))}
                            </section>
                        ))}
                    </div>
                </div>
            </main>

            <SiteFooter />
        </>
    );
}
