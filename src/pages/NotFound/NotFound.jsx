import "./NotFound.css";

import SmartLink from "../../components/SmartLink/SmartLink";
import usePageMeta from "../../hooks/usePageMeta";

export default function NotFound() {
    usePageMeta("Page not found | Meghana Steel & Cements");

    return (
        <section className="not-found">
            <div className="container">
                <p className="not-found-code">404</p>
                <h1>This page could not be found</h1>
                <p>The link may be old or mistyped. Let&apos;s get you back on site.</p>

                <div className="not-found-actions">
                    <SmartLink to="/" className="btn btn-primary">Back to Home</SmartLink>
                    <SmartLink to="/products" className="btn btn-secondary">View Products</SmartLink>
                </div>
            </div>
        </section>
    );
}
