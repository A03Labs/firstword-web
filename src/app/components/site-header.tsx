import Link from "next/link";

import { Brand } from "./brand";
import { navLink, shell } from "./styles";

export function SiteHeader() {
    return (
        <header className={`${shell} flex items-center justify-between gap-4 py-4 sm:py-5`}>
            <Brand />
            <nav className="flex items-center gap-5 sm:gap-8" aria-label="Site">
                <Link className={navLink} href="/read">
                    Read
                </Link>
                <Link className={navLink} href="/bibles">
                    Translations
                </Link>
                {/* The homepage opens with the store links, so on a phone the brand covers this. */}
                <Link className={`${navLink} max-sm:hidden`} href="/#download">
                    Get the app
                </Link>
            </nav>
        </header>
    );
}
