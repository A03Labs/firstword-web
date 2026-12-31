/** The target in the logo's "O", drawn large and put to work as the session timer. */
export function FocusRings() {
    const radius = 188;
    const length = 2 * Math.PI * radius;

    return (
        <figure className="relative mx-auto aspect-square w-full max-w-[30rem]">
            <svg
                aria-label="A Focus mode session on Psalm 27 with 24 minutes left"
                className="size-full"
                role="img"
                viewBox="0 0 400 400"
            >
                <g fill="none" stroke="currentColor">
                    <circle cx="200" cy="200" r={radius} strokeWidth="16" opacity="0.22" />
                    {/* Two thirds of the session is done, clockwise from the top. */}
                    <circle
                        cx="200"
                        cy="200"
                        r={radius}
                        strokeDasharray={`${(length * 2) / 3} ${length}`}
                        strokeWidth="16"
                        transform="rotate(-90 200 200)"
                    />
                    <circle cx="200" cy="200" r="154" strokeWidth="16" />
                    <circle cx="200" cy="200" r="120" strokeWidth="16" />
                </g>
            </svg>
            <figcaption
                aria-hidden="true"
                className="absolute inset-0 flex flex-col items-center justify-center"
            >
                <span className="text-[clamp(2.6rem,11vw,4.25rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
                    24:00
                </span>
                <span className="mt-2 text-sm font-medium text-on-ink-muted sm:text-base">Psalm 27</span>
            </figcaption>
        </figure>
    );
}
