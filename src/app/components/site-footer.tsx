import Link from "next/link";

import { CONTACT_EMAIL } from "@/lib/legal/contact";

import { Brand } from "./brand";
import { navLink, shell } from "./styles";

export { CONTACT_EMAIL };

const links = [
    ["Read", "/read"],
    ["Translations", "/bibles"],
    ["Privacy Policy", "/privacy"],
    ["Terms of Use", "/terms"],
    ["Delete Account", "/delete-account"],
] as const;

export function SiteFooter() {
    return (
        <footer className="border-t border-rule">
            <div
                className={`${shell} flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between`}
            >
                <Brand />
                <nav className="flex flex-wrap gap-x-7 gap-y-1" aria-label="Footer">
                    {links.map(([name, href]) => (
                        <Link className={navLink} href={href} key={href}>
                            {name}
                        </Link>
                    ))}
                    <a className={navLink} href={`mailto:${CONTACT_EMAIL}`}>
                        Contact
                    </a>
                </nav>
            </div>
        </footer>
    );
}
