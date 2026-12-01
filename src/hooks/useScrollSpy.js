import { useEffect, useMemo, useState } from "react";

/**
 * Returns the id of the section currently "in view" (the last one whose
 * top edge has scrolled past `offset` px from the top of the window).
 * Uses a passive, rAF-throttled scroll listener and looks elements up
 * at event time, so lazily-rendered sections are handled.
 */
export default function useScrollSpy(ids, offset = 120) {
    const key = ids.join("|");
    const list = useMemo(() => (key ? key.split("|") : []), [key]);
    const [active, setActive] = useState(null);

    useEffect(() => {
        if (!list.length) return undefined;

        let frame = 0;

        const compute = () => {
            frame = 0;
            let current = null;

            for (const id of list) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top - offset <= 1) {
                    current = id;
                }
            }

            const atBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 4;

            if (atBottom) {
                const last = [...list]
                    .reverse()
                    .find((id) => document.getElementById(id));
                if (last) current = last;
            }

            setActive((prev) => (prev === current ? prev : current));
        };

        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(compute);
        };

        schedule();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);

        return () => {
            if (frame) cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, [list, offset]);

    return list.length ? active : null;
}
