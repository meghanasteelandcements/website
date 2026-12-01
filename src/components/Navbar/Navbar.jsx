import "./Navbar.css";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineLocationMarker, HiOutlineMenu, HiX } from "react-icons/hi";

import WhatsAppButton from "../WhatsAppButton/WhatsAppButton";
import SmartLink from "../SmartLink/SmartLink";
import useScrollSpy from "../../hooks/useScrollSpy";
import { HOME_SECTION_IDS, MAIN_NAV } from "../../config/navigation";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { pathname } = useLocation();

    const onHome = pathname === "/";
    const spy = useScrollSpy(onHome ? HOME_SECTION_IDS : [], 140);

    function isActive(item) {
        if (item.to !== "/") {
            return (
                pathname === item.to ||
                pathname.startsWith(`${item.to}/`) ||
                (onHome && item.spy?.includes(spy))
            );
        }
        return onHome && !!item.spy?.includes(spy ?? "home");
    }

    function linkTarget(item) {
        return item.hash ? { pathname: item.to, hash: `#${item.hash}` } : item.to;
    }

    // Lock page scroll + Escape-to-close while the mobile menu is open
    useEffect(() => {
        if (!menuOpen) return undefined;

        document.body.style.overflow = "hidden";

        function handleKeyDown(e) {
            if (e.key === "Escape") setMenuOpen(false);
        }

        function handleResize() {
            if (window.innerWidth > 1023) setMenuOpen(false);
        }

        document.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);

        return () => {
            document.body.style.overflow = "";
            document.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", handleResize);
        };
    }, [menuOpen]);

    return (
        <header className="navbar">
            <div className="container">
                <div className="navbar-inner">
                    <SmartLink to="/" className="navbar-logo" aria-label="Meghana Steel & Cements — home">
                        <span className="logo-mayuri">M</span>
                        <span className="logo-ceramics">SC</span>
                    </SmartLink>

                    <nav className="navbar-links" aria-label="Main">
                        {MAIN_NAV.map((item) => (
                            <SmartLink
                                key={item.label}
                                to={linkTarget(item)}
                                className={isActive(item) ? "is-active" : undefined}
                                aria-current={isActive(item) ? "page" : undefined}
                            >
                                {item.label}
                            </SmartLink>
                        ))}
                    </nav>

                    <div className="navbar-actions">
                        <WhatsAppButton />

                        <SmartLink
                            to={{ pathname: "/", hash: "#contact" }}
                            className="navbar-button"
                        >
                            <HiOutlineLocationMarker />
                            Visit Office
                        </SmartLink>

                        <button
                            type="button"
                            className="navbar-toggle"
                            onClick={() => setMenuOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={menuOpen}
                        >
                            <HiOutlineMenu />
                        </button>
                    </div>
                </div>
            </div>

            {createPortal(
                <AnimatePresence>
                    {menuOpen && (
                        <>
                            <motion.div
                                className="navbar-mobile-backdrop"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                onClick={() => setMenuOpen(false)}
                            />

                            <motion.nav
                                className="navbar-mobile-panel"
                                aria-label="Mobile"
                                initial={{ x: "100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "100%" }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <button
                                    type="button"
                                    className="navbar-mobile-close"
                                    onClick={() => setMenuOpen(false)}
                                    aria-label="Close menu"
                                >
                                    <HiX />
                                </button>

                                <div className="navbar-mobile-eyebrow">
                                    <span>Menu</span>
                                </div>

                                <div className="navbar-mobile-links">
                                    {MAIN_NAV.map((item, index) => (
                                        <motion.div
                                            key={item.label}
                                            initial={{ opacity: 0, x: 16 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{
                                                duration: 0.4,
                                                delay: 0.15 + index * 0.05,
                                                ease: [0.16, 1, 0.3, 1],
                                            }}
                                        >
                                            <SmartLink
                                                to={linkTarget(item)}
                                                className={isActive(item) ? "is-active" : undefined}
                                                aria-current={isActive(item) ? "page" : undefined}
                                                onClick={() => setMenuOpen(false)}
                                            >
                                                {item.label}
                                            </SmartLink>
                                        </motion.div>
                                    ))}
                                </div>

                                <SmartLink
                                    to={{ pathname: "/", hash: "#contact" }}
                                    className="navbar-button navbar-mobile-cta"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <HiOutlineLocationMarker />
                                    Visit Office
                                </SmartLink>
                            </motion.nav>
                        </>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </header>
    );
}
