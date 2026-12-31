"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";

import { VerseText } from "./verse-text";

export type Edition = {
    id: string;
    name: string;
    verses: { verse: number; text: string }[];
};

const PENS = [
    { id: "yellow", name: "Yellow", color: "var(--mark-yellow)" },
    { id: "pink", name: "Pink", color: "var(--mark-pink)" },
    { id: "blue", name: "Blue", color: "var(--mark-blue)" },
] as const;

type PenId = (typeof PENS)[number]["id"];

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

/**
 * The product, tried rather than described: a passage the visitor can highlight.
 * It opens with one verse already marked, which is also what explains the pens.
 */
export function MarkedPassage({ reference, editions }: { reference: string; editions: Edition[] }) {
    const [editionId, setEditionId] = useState(editions[0].id);
    const [pen, setPen] = useState<PenId>("yellow");
    const [marks, setMarks] = useState<Record<number, PenId>>({
        [editions[0].verses[0].verse]: "yellow",
    });
    const edition = editions.find(({ id }) => id === editionId) ?? editions[0];

    /** Marking a verse again with the same pen lifts the mark. */
    function mark(verse: number) {
        setMarks((current) => {
            const next = { ...current };
            if (next[verse] === pen) delete next[verse];
            else next[verse] = pen;
            return next;
        });
    }

    function onKeyDown(event: KeyboardEvent, verse: number) {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        mark(verse);
    }

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{reference}</h3>
                <div className="-ml-3 flex sm:ml-0" role="group" aria-label="Translation">
                    {editions.map(({ id, name }) => (
                        <button
                            aria-pressed={id === edition.id}
                            className={`min-h-11 rounded-full px-3 text-sm font-medium text-muted underline-offset-[6px] aria-pressed:text-foreground aria-pressed:underline aria-pressed:decoration-2 ${focusRing}`}
                            key={id}
                            onClick={() => setEditionId(id)}
                            type="button"
                        >
                            {name}
                        </button>
                    ))}
                </div>
            </div>

            <p className="mt-6 font-scripture text-[clamp(1.5rem,2.5vw,2.1rem)] leading-[1.55] tracking-[-0.012em] sm:mt-8">
                {edition.verses.map(({ verse, text }) => {
                    const markedWith = PENS.find(({ id }) => id === marks[verse]);
                    return (
                        <span key={verse}>
                            {/* A span, not a <button>: a button is laid out as one block and
                                could not wrap through the paragraph the way a verse does. */}
                            <span
                                aria-pressed={markedWith !== undefined}
                                className={`cursor-pointer py-[0.12em] ${focusRing} ${markedWith ? "marked" : ""}`}
                                key={`${verse}-${markedWith?.id ?? "plain"}`}
                                onClick={() => mark(verse)}
                                onKeyDown={(event) => onKeyDown(event, verse)}
                                role="button"
                                style={{ "--mark": markedWith?.color } as CSSProperties}
                                tabIndex={0}
                            >
                                <sup className="mr-1 font-sans text-[0.45em] font-semibold">{verse}</sup>
                                <VerseText text={text} />
                            </span>{" "}
                        </span>
                    );
                })}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <div className="flex gap-1" role="group" aria-label="Highlighter colour">
                    {PENS.map(({ id, name, color }) => (
                        <button
                            aria-label={name}
                            aria-pressed={pen === id}
                            className={`group grid size-11 place-items-center rounded-full ${focusRing}`}
                            key={id}
                            onClick={() => setPen(id)}
                            type="button"
                        >
                            <span
                                className="size-8 rounded-full outline-2 outline-offset-2 outline-transparent group-aria-pressed:outline-foreground"
                                style={{ backgroundColor: color }}
                            />
                        </button>
                    ))}
                </div>
                <p className="text-sm text-muted">Pick a colour, then tap a verse to mark it.</p>
            </div>
        </div>
    );
}
