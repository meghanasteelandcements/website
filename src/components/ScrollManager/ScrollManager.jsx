import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Handles scrolling for every navigation in the site:
 *  - "/#about", "/products#cement"  -> scroll to that section
 *    (waits briefly if the section is still rendering)
 *  - any other navigation           -> back to the top
 * The sticky-header offset comes from `scroll-margin-top` in the CSS,
 * so there are no magic numbers here.
 */
export default function ScrollManager() {
    const { pathname, hash, key } = useLocation();
    const previousPath = useRef(null);

    useEffect(() => {
        const isFirstRender = previousPath.current === null;
        const samePage = previousPath.current === pathname;
        previousPath.current = pathname;

        const behavior = isFirstRender || !samePage ? "instant" : "smooth";

        if (!hash) {
            window.scrollTo({ top: 0, behavior });
            return undefined;
        }

        const id = decodeURIComponent(hash.slice(1));
        let attempts = 0;
        let timer;
        let settle;
        let userTookOver = false;

        const stopSettling = () => {
            userTookOver = true;
        };
        const userEvents = ["wheel", "touchstart", "keydown", "mousedown"];
        userEvents.forEach((e) =>
            window.addEventListener(e, stopSettling, { passive: true })
        );

        // After a page change the content above the target (data tables,
        // lazy images) can still grow. Keep the target aligned for a
        // moment, unless the visitor starts scrolling themselves.
        const keepAligned = () => {
            const el = document.getElementById(id);
            if (!el || userTookOver) return;

            const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
            const drift = el.getBoundingClientRect().top - margin;

            if (Math.abs(drift) > 3) {
                window.scrollTo({ top: window.scrollY + drift, behavior: "instant" });
            }
        };

        const scrollToTarget = () => {
            const el = document.getElementById(id);

            if (el) {
                el.scrollIntoView({ behavior, block: "start" });

                if (behavior === "instant") {
                    let ticks = 0;
                    settle = setInterval(() => {
                        keepAligned();
                        if (++ticks >= 15) clearInterval(settle);
                    }, 100);
                }
                return;
            }

            if (attempts++ < 40) {
                timer = setTimeout(scrollToTarget, 50);
            }
        };

        scrollToTarget();

        return () => {
            clearTimeout(timer);
            clearInterval(settle);
            userEvents.forEach((e) => window.removeEventListener(e, stopSettling));
        };
    }, [pathname, hash, key]);

    return null;
}
