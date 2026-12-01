import { useEffect } from "react";

const DEFAULT_TITLE = "Meghana Steel & Cements | TMT Steel, Cement & Construction Materials in Bengaluru";

/** Sets the browser-tab title and meta description for the current page. */
export default function usePageMeta(title, description) {
    useEffect(() => {
        document.title = title || DEFAULT_TITLE;

        if (description) {
            const tag = document.querySelector('meta[name="description"]');
            if (tag) tag.setAttribute("content", description);
        }
    }, [title, description]);
}
