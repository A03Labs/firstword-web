import Link from "next/link";

import { PageIntro } from "./components/page-intro";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { btnInk, shell, textLink } from "./components/styles";

export default function NotFound() {
    return (
        <>
            <SiteHeader />
            <main className="min-h-[60vh]">
                <PageIntro title="This page isn’t here">
                    <p>The link may be old or mistyped. You can still open the Bible or start over.</p>
                </PageIntro>
                <div className={`${shell} flex flex-wrap items-center gap-x-8 gap-y-4 pb-20`}>
                    <Link className={btnInk} href="/read">
                        Read the Bible
                    </Link>
                    <Link className={textLink} href="/">
                        Go to the homepage
                    </Link>
                </div>
            </main>
            <SiteFooter />
        </>
    );
}
