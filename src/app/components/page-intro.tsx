import type { ReactNode } from "react";

import { displayLg, lede, shell } from "./styles";

/** The title block that opens every page except the homepage and the reader. */
export function PageIntro({ title, children }: { title: string; children?: ReactNode }) {
    return (
        <div className={`${shell} pb-10 pt-10 sm:pb-14 sm:pt-16`}>
            <h1 className={`${displayLg} max-w-[18ch]`} id="top">
                {title}
            </h1>
            {children ? <div className={`${lede} mt-6 max-w-[56ch]`}>{children}</div> : null}
        </div>
    );
}
