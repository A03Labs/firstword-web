/**
 * Tailwind class strings shared across routes, so the page shell, the type
 * scale, and the buttons stay identical instead of being retyped and drifting.
 * The rules behind them are at the top of `globals.css`.
 */

/** Page gutter and max measure, used by every full-width band. */
export const shell = "mx-auto w-[min(1200px,calc(100%-2.5rem))] sm:w-[min(1200px,calc(100%-4rem))]";

/** Vertical rhythm between the major bands of a page. */
export const band = "py-16 sm:py-24 lg:py-28";

/* --- Type ---------------------------------------------------------------- */

export const displayXl =
    "text-[clamp(2.9rem,7.4vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance";
export const displayLg =
    "text-[clamp(2.25rem,5.2vw,3.75rem)] font-semibold leading-[1.03] tracking-[-0.038em] text-balance";
export const displayMd =
    "text-[clamp(1.5rem,2.6vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-balance";

const ledeSize = "text-lg leading-[1.6] sm:text-xl sm:leading-[1.55]";
export const lede = `${ledeSize} text-muted`;
export const ledeOnInk = `${ledeSize} text-on-ink-muted`;

/** Names a control, a term, or a source. Sentence case. */
export const label = "text-sm font-medium text-muted";

/* --- Controls ------------------------------------------------------------ */

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-current";

const btnBase = `inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 text-base font-semibold no-underline transition-opacity duration-150 hover:opacity-80 ${focusRing} motion-reduce:transition-none`;

/** Solid ink on paper. The ring is named because `current` would be the label's colour. */
export const btnInk = `${btnBase} bg-foreground text-background focus-visible:outline-foreground`;

/** Solid paper on the black field. */
export const btnPaper = `${btnBase} bg-on-ink text-ink-panel focus-visible:outline-on-ink`;

/** A smaller, outlined control for tools beside the text. */
export const btnTool = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-control-rule px-5 text-sm font-semibold no-underline transition-colors duration-150 hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40 ${focusRing} motion-reduce:transition-none`;

export const textLink = `font-semibold underline decoration-1 underline-offset-4 hover:decoration-2 ${focusRing}`;

export const navLink = `inline-flex min-h-11 items-center text-[0.95rem] font-medium no-underline underline-offset-[6px] hover:underline ${focusRing}`;
