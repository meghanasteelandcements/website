import "./Products.css";

import { useEffect, useState } from "react";

import Reveal from "../../components/Reveal/Reveal";
import Button from "../../components/Button/Button";
import ProductCard from "../../components/ProductCard/ProductCard";

import { loadExcel } from "../../utils/excel";

export default function Products() {

    const [categories, setCategories] = useState([]);

    useEffect(() => {

        async function loadCategories() {

            let rows = [];

            try {
                rows = await loadExcel("/data/categories.xlsx");
            } catch (error) {
                console.error("Failed to load categories", error);
            }

            const formatted = rows
                .filter(category => category.enabled === true || category.enabled === "TRUE")
                .sort((a, b) => a.displayOrder - b.displayOrder)
                .map(category => ({

                    ...category,

                    image: `/images/categories/${category.image}`

                }));

            setCategories(formatted);

        }

        loadCategories();

    }, []);

    return (

        <section

            className="products"

            id="products"

        >

            <div className="container">

                {/* Section Label */}

                <Reveal className="products-label">

                    <div className="label-line"></div>
                    
                    <span>

                        OUR PRODUCTS

                    </span>

                    <div className="label-line"></div>

                </Reveal>

                {/* Heading */}

                <Reveal as="h2" delay={0.1}>

                    Quality Steel & Cement

                    <br />

                    For Every Construction Need

                </Reveal>

                {/* Intro */}

                <Reveal as="p" className="products-intro" delay={0.15}>

                    Explore our range of high-quality steel and cement products from trusted brands,
                    delivering strength, durability, and reliability for every construction project.

                </Reveal>

                {/* Grid */}

                <div className="products-grid">

                    {

                        categories.map((category, index) => (

                            <ProductCard

                                key={category.id}

                                category={category}

                                revealDelay={(index % 4) * 0.08}

                            />

                        ))

                    }

                </div>

                <Reveal className="products-cta">

                    <Button to="/products">

                        View Full Catalogue

                    </Button>

                </Reveal>

            </div>

        </section>

    );

}