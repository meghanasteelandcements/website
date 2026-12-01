import "./CatalogueSection.css";

import { useEffect, useState } from "react";

import CatalogueItem from "../../components/CatalogueItem/CatalogueItem";
import { loadExcel } from "../../utils/excel";

export default function CatalogueSection({ id, title, excel, showImages = true }) {
    const [state, setState] = useState({ status: "loading", products: [] });

    useEffect(() => {
        let cancelled = false;

        loadExcel(excel)
            .then((products) => {
                if (!cancelled) setState({ status: "ready", products });
            })
            .catch((error) => {
                console.error(`Failed to load ${title}`, error);
                if (!cancelled) setState({ status: "error", products: [] });
            });

        return () => {
            cancelled = true;
        };
    }, [excel, title]);

    const { status, products } = state;

    return (
        <section id={id} className="catalogue-section" aria-labelledby={`${id}-title`}>
            <div className="container">
                <div className="catalogue-section-header">
                    <div>
                        <p className="section-label">PRODUCT CATEGORY</p>
                        <h2 id={`${id}-title`}>{title}</h2>
                    </div>

                    <div className="catalogue-count">
                        {status === "loading" && "Loading…"}
                        {status === "ready" &&
                            `${products.length} ${products.length === 1 ? "Product" : "Products"}`}
                    </div>
                </div>

                <div className="catalogue-divider"></div>

                {status === "loading" && (
                    <div className="catalogue-loading" role="status">Loading products…</div>
                )}

                {status === "error" && (
                    <div className="catalogue-empty">
                        We couldn&apos;t load this category right now. Please refresh the page or call us.
                    </div>
                )}

                {status === "ready" && products.length === 0 && (
                    <div className="catalogue-empty">New products are coming soon.</div>
                )}

                {status === "ready" && products.length > 0 && (
                    <div className="catalogue-grid">
                        {products.map((product, index) => (
                            <CatalogueItem
                                key={`${product.Name ?? product.name ?? "item"}-${index}`}
                                product={product}
                                category={id}
                                categoryTitle={title}
                                showImage={showImages}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
