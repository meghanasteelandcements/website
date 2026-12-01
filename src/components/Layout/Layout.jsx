import "./Layout.css";

import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import ScrollManager from "../ScrollManager/ScrollManager";

/** Shared shell: skip-link, navbar, page content, footer. */
export default function Layout() {
    return (
        <>
            <a className="skip-link" href="#main">
                Skip to content
            </a>

            <ScrollManager />
            <Navbar />

            <main id="main">
                <Suspense fallback={<div className="page-loading" role="status">Loading…</div>}>
                    <Outlet />
                </Suspense>
            </main>

            <Footer />
        </>
    );
}
