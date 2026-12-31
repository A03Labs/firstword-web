import Link from "next/link";

import { formatReference } from "@/lib/bible/books";
import { readVerse } from "@/lib/bible/store";
import { TRANSLATIONS } from "@/lib/bible/translations";

import { btnTool, displayMd, textLink } from "./styles";
import { VerseText } from "./verse-text";

/** Genesis 1:3, the first words God speaks, and short enough to compare at a glance. */
const SAMPLE = { book: 1, chapter: 1, verse: 3 };

export const SAMPLE_REFERENCE = formatReference(SAMPLE.book, SAMPLE.chapter, SAMPLE.verse);

/** Every edition, each introduced by the same verse in its own words. */
export async function TranslationList() {
    const entries = await Promise.all(
        TRANSLATIONS.map(async (translation) => ({
            translation,
            sample: await readVerse(translation, SAMPLE.book, SAMPLE.chapter, SAMPLE.verse),
        })),
    );

    return (
        <ul className="border-b border-rule">
            {entries.map(({ translation, sample }) => (
                <li
                    className="grid gap-6 border-t border-rule py-9 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-12"
                    key={translation.id}
                >
                    <h3 className={displayMd}>{translation.name}</h3>
                    <div>
                        {sample ? (
                            <p className="font-scripture text-[clamp(1.6rem,3.3vw,2.6rem)] leading-[1.3] tracking-[-0.018em] text-balance">
                                <VerseText text={sample.text} />
                            </p>
                        ) : null}
                        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <Link
                                className={btnTool}
                                href={`/read?translation=${translation.id}&book=1&chapter=1`}
                            >
                                Read the {translation.name}
                            </Link>
                            <Link className={`${textLink} text-sm`} href={`/bibles/${translation.slug}`}>
                                About this translation
                            </Link>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}
