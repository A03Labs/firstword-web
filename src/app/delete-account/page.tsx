import { pageMetadata } from "@/lib/page-metadata";

import { PageIntro } from "../components/page-intro";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { displayMd, shell } from "../components/styles";

export const metadata = pageMetadata({
    title: "Delete Account",
    description: "Delete your FirstWord account and associated data from inside the app.",
    path: "/delete-account",
});

const steps = [
    "Open FirstWord and go to Settings.",
    "Tap Account.",
    "Tap Delete account — it sits directly beneath Sign out, and both are in red.",
    "Confirm the prompt. Your account and its data are queued for deletion straight away.",
];

const dataList = [
    "Notes, prayers, reflections, and journal entries",
    "Reading history and reading-plan progress",
    "Highlights, bookmarks, and streak history",
    "Account and profile information",
];

export default function DeleteAccountPage() {
    return (
        <>
            <SiteHeader />

            <main>
                <PageIntro title="Delete your account">
                    <p>
                        You can remove your FirstWord account and the personal data associated with it
                        from inside the app, in a few taps, without contacting us.
                    </p>
                </PageIntro>

                <div
                    className={`${shell} grid gap-14 pb-20 pt-4 sm:pb-28 lg:grid-cols-[1.3fr_1fr] lg:gap-20`}
                >
                    <section>
                        <h2 className={displayMd}>Delete from the app</h2>
                        <ol className="mt-6 border-b border-rule">
                            {steps.map((step, index) => (
                                <li
                                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline border-t border-rule py-5 text-lg leading-7"
                                    key={step}
                                >
                                    <span
                                        aria-hidden="true"
                                        className="text-2xl font-semibold tabular-nums tracking-[-0.03em]"
                                    >
                                        {index + 1}
                                    </span>
                                    <span className="max-w-[48ch]">{step}</span>
                                </li>
                            ))}
                        </ol>
                    </section>

                    <section className="self-start bg-surface-muted p-6 sm:p-9">
                        <h2 className={displayMd}>What will be deleted</h2>
                        <ul className="mt-5 grid list-disc gap-2.5 pl-5 leading-7 marker:text-muted">
                            {dataList.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                        <p className="mt-6 font-semibold leading-7">
                            This is permanent. Deletion cannot be undone once it has been completed.
                        </p>
                    </section>
                </div>
            </main>

            <SiteFooter />
        </>
    );
}
