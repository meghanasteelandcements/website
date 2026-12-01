import "./ProductCatalogue.css";

import CatalogueSection from "../../sections/CatalogueSection/CatalogueSection";
import SubNav from "../../components/SubNav/SubNav";
import SmartLink from "../../components/SmartLink/SmartLink";
import usePageMeta from "../../hooks/usePageMeta";

import { CATALOGUE_CATEGORIES } from "../../config/catalogue";
import catalogueHero from "../../assets/images/catalogue/catalogue.webp";

export default function ProductCatalogue() {
    usePageMeta(
        "Product Catalogue | Meghana Steel & Cements",
        "Browse TMT steel, cement brands and construction essentials available at Meghana Steel & Cements, Bengaluru."
    );

    return (
        <div className="catalogue-page">
            <section className="catalogue-hero">
                <div className="catalogue-hero-image">
                    <img
                        src={catalogueHero}
                        alt=""
                        fetchPriority="high"
                    />
                </div>

                <div className="container">
                    <nav className="breadcrumb" aria-label="Breadcrumb">
                        <SmartLink to="/">Home</SmartLink>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">Product Catalogue</span>
                    </nav>

                    <p className="section-label">PRODUCT CATALOGUE</p>

                    <h1>
                        Explore Our
                        <span> Collections</span>
                    </h1>

                    <p className="catalogue-hero-text">
                        Browse our range of TMT steel, trusted cement brands and
                        essential construction materials. Tap Enquire on any
                        product to message us on WhatsApp.
                    </p>
                </div>
            </section>

            <SubNav
                label="Catalogue categories"
                basePath="/products"
                items={CATALOGUE_CATEGORIES.map(({ id, title }) => ({ id, label: title }))}
            />

            {CATALOGUE_CATEGORIES.map((category) => (
                <CatalogueSection key={category.id} {...category} />
            ))}
        </div>
    );
}
