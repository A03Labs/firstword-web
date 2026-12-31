import Link from "next/link";

/**
 * The dove-and-open-book emblem. The art is white on transparent, so it is used
 * as a mask and painted in the current text colour, which lets it sit on paper,
 * on the black field, and in either theme.
 */
export function BrandMark({ className = "size-10" }: { className?: string }) {
    return (
        <span
            aria-hidden="true"
            className={`block shrink-0 bg-current [mask:url(/images/logo-mark.png)_center/contain_no-repeat] ${className}`}
        />
    );
}

export function Brand() {
    return (
        <Link
            className="inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-[-0.03em] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            href="/"
        >
            <BrandMark />
            FirstWord
        </Link>
    );
}
