import Link from "next/link";

import { CONTACT_EMAIL } from "@/lib/legal/contact";

import { Brand } from "./brand";
import { btnQuiet, plate, plateLink, shell } from "./styles";

type SiteHeaderProps = {
    /** Rendered under the bar, inside the same ink plate (page title, lede). */
    children?: React.ReactNode;
    /** Links to leave out — the current page, or support links that belong only in the colophon. */
    hide?: readonly string[];
};

export function SiteHeader({ children }: SiteHeaderProps) {
    return (
        <header className={plate}>
            <div className={shell}>
                <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4 sm:py-5 sm:gap-6">
                    <Brand />
                    <nav className="flex items-center gap-3 sm:gap-[clamp(1rem,3vw,1.75rem)]" aria-label="Site">
                        <Link className={plateLink} href="/bibles">
                            <span className="hidden sm:inline">Bible </span>Translations
                        </Link>
                        <a className={plateLink} href={`mailto:${CONTACT_EMAIL}`}>
                            Contact
                        </a>
                        {/* <Link className={btnQuiet} href="/#download">
                            Get Started
                        </Link> */}
                    </nav>
                </div>
                {children}
            </div>
        </header>
    );
}
