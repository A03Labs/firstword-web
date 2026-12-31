import { ATTRIBUTION } from "@/lib/bible/translations";
import { pageMetadata } from "@/lib/page-metadata";

import { PageIntro } from "../components/page-intro";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { shell } from "../components/styles";
import { SAMPLE_REFERENCE, TranslationList } from "../components/translation-list";

export const metadata = pageMetadata({
    title: "Bible Translations",
    description:
        "Read the King James Version, the Gen Z Bible, and the Nigerian Pidgin Bible online.",
    path: "/bibles",
});

export default function BiblesIndexPage() {
    return (
        <>
            <SiteHeader />

            <main>
                <PageIntro title="Bible translations">
                    <p>
                        The King James Version, and the World English Bible reworded in Gen Z English
                        and Nigerian Pidgin. Free to read in the browser with no account. This is {SAMPLE_REFERENCE} in each.
                    </p>
                </PageIntro>

                <div className={`${shell} pb-20 sm:pb-28`}>
                    <h2 className="sr-only">Editions</h2>
                    <TranslationList />
                    <p className="mt-7 max-w-[75ch] text-sm leading-6 text-muted">{ATTRIBUTION} The King James Version is a separate public-domain text, shown unaltered.</p>
                </div>
            </main>

            <SiteFooter />
        </>
    );
}
