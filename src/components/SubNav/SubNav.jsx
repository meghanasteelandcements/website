import "./SubNav.css";

import { useEffect, useRef } from "react";

import SmartLink from "../SmartLink/SmartLink";
import useScrollSpy from "../../hooks/useScrollSpy";

/**
 * Sticky section menu shown under the main navbar on long pages
 * (Product Catalogue, Material Guide).
 *
 *  items    : [{ id, label }]  — ids of the sections on the page
 *  basePath : route of the page, so links keep working from anywhere
 */
export default function SubNav({ items, basePath, label }) {
    const ids = items.map((item) => item.id);
    const active = useScrollSpy(ids, 150);
    const barRef = useRef(null);

    // keep the active tab visible when the bar scrolls sideways on phones
    useEffect(() => {
        const bar = barRef.current;
        const tab = bar?.querySelector(".is-active");
        if (!bar || !tab) return;

        const target = tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2;
        bar.scrollTo({ left: target, behavior: "smooth" });
    }, [active]);

    return (
        <nav className="subnav" aria-label={label}>
            <div className="container subnav-inner" ref={barRef}>
                {items.map((item) => (
                    <SmartLink
                        key={item.id}
                        to={{ pathname: basePath, hash: `#${item.id}` }}
                        className={active === item.id ? "is-active" : undefined}
                        aria-current={active === item.id ? "location" : undefined}
                    >
                        {item.label}
                    </SmartLink>
                ))}
            </div>
        </nav>
    );
}
