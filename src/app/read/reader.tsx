"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

import { btnTool, displayXl, label, textLink } from "../components/styles";
import { plainVerse, VerseText } from "../components/verse-text";
import { BOOKS, formatReference, getBook } from "@/lib/bible/books";
import {
    chapterCount,
    getTranslation,
    isTranslationId,
    PARAPHRASE_WARNING,
    TRANSLATIONS,
    type TranslationId,
} from "@/lib/bible/translations";

type Verse = { verse: number; text: string };

type Reference = { translationId: TranslationId; book: number; chapter: number };

/** The outcome of a chapter request. */
type Settled =
    | { status: "ready"; verses: Verse[] }
    | { status: "error"; message: string; retriable: boolean };

type LoadState = { status: "loading" } | Settled;

const DEFAULT_REFERENCE: Reference = { translationId: "GENZ", book: 1, chapter: 1 };

/* --- Reference plumbing -------------------------------------------------- */

function parseInteger(raw: string | null): number | undefined {
    if (raw === null || !/^[1-9][0-9]{0,6}$/.test(raw)) return undefined;
    return Number(raw);
}

/** Zero when the book does not exist, so callers can treat it as "no chapters". */
function chaptersIn(translationId: TranslationId, bookNumber: number): number {
    const translation = getTranslation(translationId);
    const book = getBook(bookNumber);
    return translation && book ? chapterCount(translation, book) : 0;
}

/**
 * Reads a reference out of the query string, falling back a field at a time so a
 * hand-edited or truncated URL still lands somewhere readable rather than on an
 * error screen.
 */
function readReference(params: URLSearchParams): Reference {
    const rawTranslation = params.get("translation") ?? "";
    const translationId = isTranslationId(rawTranslation)
        ? rawTranslation
        : DEFAULT_REFERENCE.translationId;

    const book = parseInteger(params.get("book"));
    const safeBook = book !== undefined && getBook(book) ? book : DEFAULT_REFERENCE.book;

    const chapter = parseInteger(params.get("chapter"));
    const safeChapter =
        chapter !== undefined && chapter <= chaptersIn(translationId, safeBook)
            ? chapter : DEFAULT_REFERENCE.chapter;

    return { translationId, book: safeBook, chapter: safeChapter };
}

function referenceQuery({ translationId, book, chapter }: Reference): string {
    return `translation=${translationId}&book=${book}&chapter=${chapter}`;
}

/** The chapter before this one, crossing into the previous book. `null` at Genesis 1. */
function previousChapter(reference: Reference): Reference | null {
    if (reference.chapter > 1) return { ...reference, chapter: reference.chapter - 1 };
    const previousBook = getBook(reference.book - 1);
    if (!previousBook) return null;
    return { ...reference, book: previousBook.number, chapter: chaptersIn(reference.translationId, previousBook.number) };
}

/** The chapter after this one, crossing into the next book. `null` at Revelation 22. */
function nextChapter(reference: Reference): Reference | null {
    if (reference.chapter < chaptersIn(reference.translationId, reference.book)) {
        return { ...reference, chapter: reference.chapter + 1 };
    }
    const following = getBook(reference.book + 1);
    if (!following) return null;
    return { ...reference, book: following.number, chapter: 1 };
}

/* --- Verse actions ------------------------------------------------------- */

/** `John 3:16 — text (Gen Z Bible)`, the form used for both copy and share. */
function verseCitation(reference: Reference, verse: Verse): string {
    const name = getTranslation(reference.translationId)?.name ?? reference.translationId;
    return `${formatReference(reference.book, reference.chapter, verse.verse)} — ${plainVerse(verse.text)} (${name})`;
}

function verseUrl(reference: Reference, verse: Verse): string {
    if (typeof window === "undefined") return "";
    return `${window.location.origin}/read?${referenceQuery(reference)}#v${verse.verse}`;
}

/* --- Controls ----------------------------------------------------------- */

/** A native select, for the platform's own picker on phones, with one shared chevron. */
const selectClass =
    "min-h-12 w-full cursor-pointer appearance-none truncate rounded-lg border border-control-rule bg-background bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2012%208%22%3E%3Cpath%20d=%22m1%201.5%205%205%205-5%22%20fill=%22none%22%20stroke=%22%23858585%22%20stroke-width=%222%22/%3E%3C/svg%3E')] bg-[length:0.75rem] bg-[position:right_0.85rem_center] bg-no-repeat py-2 pl-3.5 pr-9 text-base font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

const barButtonClass =
    "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3.5 text-sm font-semibold transition-colors duration-150 hover:bg-background/20 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-background motion-reduce:transition-none";

const selectedStyle = { "--mark": "var(--mark-yellow)" } as CSSProperties;

export function BibleReader() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // The query string is the single source of truth for the reference, so the
    // back button, a shared link, and the pickers all agree.
    const reference = readReference(new URLSearchParams(searchParams.toString()));
    const { translationId, book, chapter } = reference;

    const [notice, setNotice] = useState<string | null>(null);
    const [selection, setSelection] = useState<{ key: string; verse: number } | null>(null);
    const [reloadToken, setReloadToken] = useState(0);
    const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // The result is stored against the request that produced it, and anything
    // that does not match the current request reads as "loading". That keeps the
    // effect from having to set a loading state synchronously on every reference
    // change, and makes a stale response impossible to render.
    const requestKey = `${translationId}/${book}/${chapter}#${reloadToken}`;
    const [loaded, setLoaded] = useState<{ key: string; result: Settled } | null>(null);
    const state: LoadState = loaded?.key === requestKey ? loaded.result : { status: "loading" };

    // Stored against its chapter, for the same reason: turning the page clears it.
    const chapterKey = `${translationId}/${book}/${chapter}`;
    const selected =
        state.status === "ready" && selection?.key === chapterKey
            ? state.verses.find(({ verse }) => verse === selection.verse)
            : undefined;

    const translation = getTranslation(translationId);
    const bookEntry = getBook(book);

    useEffect(() => {
        const controller = new AbortController();
        const key = `${translationId}/${book}/${chapter}#${reloadToken}`;
        const settle = (result: Settled) => setLoaded({ key, result });

        fetch(`/api/bibles/${translationId}/${book}/${chapter}`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
        })
            .then(async (response) => {
                if (response.status === 404) {
                    settle({
                        status: "error",
                        message: `${formatReference(book, chapter)} is not available in this translation.`,
                        retriable: false,
                    });
                    return;
                }
                if (!response.ok) {
                    settle({
                        status: "error",
                        message: `The Bible service returned an error (HTTP ${response.status}).`,
                        retriable: true,
                    });
                    return;
                }
                const payload = (await response.json()) as { verses?: Verse[] };
                if (!Array.isArray(payload.verses) || payload.verses.length === 0) {
                    settle({
                        status: "error",
                        message: "That chapter came back empty. Please try another chapter.",
                        retriable: true,
                    });
                    return;
                }
                settle({ status: "ready", verses: payload.verses });

                // A shared link names its verse in the hash, but the verses did not
                // exist when the browser looked for it.
                const linked = /^#v([1-9][0-9]{0,2})$/.exec(window.location.hash);
                if (linked) {
                    setSelection({
                        key: `${translationId}/${book}/${chapter}`,
                        verse: Number(linked[1]),
                    });
                    requestAnimationFrame(() =>
                        document.getElementById(`v${linked[1]}`)?.scrollIntoView({ block: "center" }),
                    );
                }
            })
            .catch((error: unknown) => {
                // An aborted request is a superseded navigation, not a failure.
                if (controller.signal.aborted) return;
                console.error(error);
                settle({
                    status: "error",
                    message: "Could not reach the Bible service. Check your connection.",
                    retriable: true,
                });
            });

        return () => controller.abort();
    }, [translationId, book, chapter, reloadToken]);

    useEffect(() => {
        return () => {
            if (noticeTimer.current) clearTimeout(noticeTimer.current);
        };
    }, []);

    function flash(message: string) {
        setNotice(message);
        if (noticeTimer.current) clearTimeout(noticeTimer.current);
        noticeTimer.current = setTimeout(() => setNotice(null), 2600);
    }

    function goTo(next: Reference) {
        router.replace(`/read?${referenceQuery(next)}`, { scroll: false });
    }

    /** Turning the page from the foot of a chapter starts the next one at its top. */
    function turnTo(next: Reference) {
        goTo(next);
        window.scrollTo({ top: 0, behavior: "instant" });
    }

    function toggleVerse(verse: number) {
        // Finishing a drag to select text is not a tap on the verse.
        if (window.getSelection()?.toString()) return;
        setSelection(selected?.verse === verse ? null : { key: chapterKey, verse });
    }

    function onVerseKeyDown(event: KeyboardEvent, verse: number) {
        if (event.key === "Escape") setSelection(null);
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        setSelection(selected?.verse === verse ? null : { key: chapterKey, verse });
    }

    async function copy(verse: Verse) {
        const text = verseCitation(reference, verse);
        try {
            await navigator.clipboard.writeText(text);
            flash("Verse copied.");
        } catch {
            flash("Copying is blocked in this browser. Select the text instead.");
        }
    }

    async function share(verse: Verse) {
        const text = verseCitation(reference, verse);
        const url = verseUrl(reference, verse);
        if (typeof navigator.share === "function") {
            try {
                await navigator.share({
                    title: formatReference(book, chapter, verse.verse),
                    text,
                    url,
                });
                return;
            } catch {
                // Dismissing the share sheet lands here; fall through to copying.
            }
        }
        try {
            await navigator.clipboard.writeText(`${text}\n${url}`);
            flash("Share link copied.");
        } catch {
            flash("Sharing is unavailable in this browser.");
        }
    }

    const previous = previousChapter(reference);
    const next = nextChapter(reference);

    return (
        <div>
            <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] gap-3 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_7rem] sm:gap-4">
                <label className="col-span-2 grid gap-1.5 sm:col-span-1">
                    <span className={label}>Translation</span>
                    <select
                        className={selectClass}
                        value={translationId}
                        onChange={(event) => {
                            const value = event.target.value;
                            if (isTranslationId(value)) goTo({ ...reference, translationId: value });
                        }}
                    >
                        {TRANSLATIONS.map((option) => (
                            <option key={option.id} value={option.id}>
                                {option.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="grid gap-1.5">
                    <span className={label}>Book</span>
                    <select
                        className={selectClass}
                        value={book}
                        onChange={(event) =>
                            // Chapter resets to 1: the current chapter may not exist in
                            // the newly selected book.
                            goTo({ ...reference, book: Number(event.target.value), chapter: 1 })
                        }
                    >
                        <optgroup label="Old Testament">
                            {BOOKS.filter((entry) => entry.testament === "old").map((entry) => (
                                <option key={entry.number} value={entry.number}>
                                    {entry.name}
                                </option>
                            ))}
                        </optgroup>
                        <optgroup label="New Testament">
                            {BOOKS.filter((entry) => entry.testament === "new").map((entry) => (
                                <option key={entry.number} value={entry.number}>
                                    {entry.name}
                                </option>
                            ))}
                        </optgroup>
                    </select>
                </label>

                <label className="grid gap-1.5">
                    <span className={label}>Chapter</span>
                    <select
                        className={selectClass}
                        value={chapter}
                        onChange={(event) =>
                            goTo({ ...reference, chapter: Number(event.target.value) })
                        }
                    >
                        {Array.from({ length: chaptersIn(translationId, book) }, (_, index) => index + 1).map(
                            (option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ),
                        )}
                    </select>
                </label>
            </div>

            <h1 className={`${displayXl} mt-12 sm:mt-16`}>{formatReference(book, chapter)}</h1>

            {/* aria-live so a screen reader hears the chapter swap, the loading text,
                and the error without the focus moving. */}
            <div
                aria-busy={state.status === "loading"}
                aria-live="polite"
                className="mt-8 min-h-[50vh] sm:mt-10"
            >
                {state.status === "loading" ? (
                    <p className="text-muted">Loading {formatReference(book, chapter)}…</p>
                ) : null}

                {state.status === "error" ? (
                    <div className="max-w-[60ch]">
                        <p className="text-lg leading-8">{state.message}</p>
                        <div className="mt-5 flex flex-wrap gap-3">
                            {state.retriable ? (
                                <button
                                    className={btnTool}
                                    onClick={() => setReloadToken((token) => token + 1)}
                                    type="button"
                                >
                                    Try again
                                </button>
                            ) : null}
                            <button
                                className={btnTool}
                                onClick={() => goTo(DEFAULT_REFERENCE)}
                                type="button"
                            >
                                Go to Genesis 1
                            </button>
                        </div>
                    </div>
                ) : null}

                {state.status === "ready" ? (
                    <ol className="grid gap-3 font-scripture text-[1.2rem] leading-[1.7] sm:text-[1.35rem]">
                        {state.verses.map(({ verse, text }) => (
                            <li
                                className="grid scroll-mt-24 grid-cols-[2rem_minmax(0,1fr)] sm:grid-cols-[2.75rem_minmax(0,1fr)]"
                                id={`v${verse}`}
                                key={verse}
                            >
                                <span
                                    aria-hidden="true"
                                    className="pt-[0.45em] font-sans text-[0.8rem] font-medium leading-none tabular-nums text-muted sm:pt-[0.6em]"
                                >
                                    {verse}
                                </span>
                                <p>
                                    <span
                                        aria-label={`Verse ${verse}. ${plainVerse(text)}`}
                                        aria-pressed={selected?.verse === verse}
                                        className={`cursor-pointer py-[0.1em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${selected?.verse === verse ? "marked" : ""}`}
                                        onClick={() => toggleVerse(verse)}
                                        onKeyDown={(event) => onVerseKeyDown(event, verse)}
                                        role="button"
                                        style={selectedStyle}
                                        tabIndex={0}
                                    >
                                        <VerseText text={text} />
                                    </span>
                                </p>
                            </li>
                        ))}
                    </ol>
                ) : null}
            </div>

            <nav
                aria-label="Chapter"
                className="mt-14 flex flex-wrap justify-between gap-3 border-t border-rule pt-6"
            >
                {previous ? (
                    <button className={btnTool} onClick={() => turnTo(previous)} type="button">
                        <span className="sr-only">Previous chapter: </span>
                        {formatReference(previous.book, previous.chapter)}
                    </button>
                ) : null}
                {next ? (
                    <button className={`${btnTool} ml-auto`} onClick={() => turnTo(next)} type="button">
                        <span>Next</span>{" "}
                        {formatReference(next.book, next.chapter)}
                    </button>
                ) : null}
            </nav>

            <p className="mt-8 text-sm leading-6 text-muted">
                {translation?.paraphrase ? `${PARAPHRASE_WARNING} ` : null}
                <Link
                    className={`${textLink} text-foreground`}
                    href={`/bibles/${translation?.slug ?? ""}`}
                >
                    About this translation
                </Link>
            </p>

            {/* Verse tools. One bar for the chosen verse, in thumb reach on a phone,
                rather than a pair of buttons under every line of Scripture. */}
            {selected ? (
                <div className="pointer-events-none sticky bottom-4 z-10 mt-8 flex justify-center">
                    <div
                        aria-label="Verse tools"
                        className="pointer-events-auto flex items-center gap-1 rounded-full bg-foreground py-1.5 pl-5 pr-1.5 text-background"
                        role="group"
                    >
                        <span className="mr-2 whitespace-nowrap text-sm font-semibold">
                            {bookEntry?.name} {chapter}:{selected.verse}
                        </span>
                        <button
                            className={barButtonClass}
                            onClick={() => void copy(selected)}
                            type="button"
                        >
                            Copy
                        </button>
                        <button
                            className={barButtonClass}
                            onClick={() => void share(selected)}
                            type="button"
                        >
                            Share
                        </button>
                        <button
                            aria-label="Clear selection"
                            className={barButtonClass}
                            onClick={() => setSelection(null)}
                            type="button"
                        >
                            <svg aria-hidden="true" height="12" viewBox="0 0 12 12" width="12">
                                <path d="m1 1 10 10M11 1 1 11" stroke="currentColor" strokeWidth="2" />
                            </svg>
                        </button>
                    </div>
                </div>
            ) : null}

            {/* Copy and share results. `role="status"` announces them without taking
                focus from the verse that was acted on. */}
            <p
                className={
                    notice
                        ? "fixed inset-x-0 top-4 z-20 mx-auto w-fit max-w-[calc(100%-2rem)] rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
                        : "sr-only"
                }
                role="status"
            >
                {notice}
            </p>
        </div>
    );
}
