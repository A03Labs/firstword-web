import { Fragment } from "react";

/**
 * A verse as it should be read. Some source verses carry `<b>` around a psalm's
 * title and `<i>` around "Selah"; those two are rendered, and because the text is
 * split rather than injected, nothing else in it can become markup.
 */
export function VerseText({ text }: { text: string }) {
    return text.split(/(<b>.*?<\/b>|<i>.*?<\/i>)/).map((part, index) => {
        if (part.startsWith("<b>")) {
            return (
                <span className="mb-1 block text-[0.85em] italic opacity-75" key={index}>
                    {plainVerse(part)}
                </span>
            );
        }
        if (part.startsWith("<i>")) return <i key={index}>{plainVerse(part)}</i>;
        return <Fragment key={index}>{part}</Fragment>;
    });
}

/** The same verse without markup, for copying and sharing. */
export function plainVerse(text: string): string {
    return text
        .replace(/<\/?[bi]>/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
