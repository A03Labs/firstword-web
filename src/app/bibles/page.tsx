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
        "Read the Gen Z and Nigerian Pidgin editions of the World English Bible online.",
    path: "/bibles",
});

export default function BiblesIndexPage() {
    return (
        <>
            <SiteHeader />

            <main>
                <PageIntro title="Bible translations">
                    <p>
                        Two paraphrase editions of the public-domain World English Bible, free to read
                        in the browser with no account. This is {SAMPLE_REFERENCE} in each.
                    </p>
                </PageIntro>

                <div className={`${shell} pb-20 sm:pb-28`}>
                    <h2 className="sr-only">Editions</h2>
                    <TranslationList />
                    <p className="mt-7 max-w-[75ch] text-sm leading-6 text-muted">{ATTRIBUTION}</p>
                </div>
            </main>

            <SiteFooter />
        </>
    );
}
