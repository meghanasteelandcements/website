import "./ProductCard.css";

import { motion } from "framer-motion";

import { HiArrowRight } from "react-icons/hi";

import { Link } from "react-router-dom";

export default function ProductCard({

    category,

    revealDelay = 0

}) {

    return (

        <motion.article

            className={`product-card span-${category.span}`}

            initial={{ opacity: 0, y: 24 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true, amount: 0.2 }}

            transition={{

                duration: 0.6,

                delay: revealDelay,

                ease: [0.16, 1, 0.3, 1]

            }}

        >

            <img

                src={category.image}

                alt={category.title}

                className="product-card-image"

                loading="lazy"

                decoding="async"

            />

            <Link
                className="product-overlay"
                to={{ pathname: "/products", hash: `#${category.id}` }}
                aria-label={`Explore ${category.title} collection`}
            >

                <div className="product-content">

                    <div className="product-number">

                        {category.number}

                    </div>

                    <div className="product-line"></div>

                    <h3>

                        {category.title}

                    </h3>

                    <p>

                        {category.description}

                    </p>

                    <div className="product-link">

                        Explore Collection

                        <HiArrowRight />

                    </div>

                </div>

            </Link>

        </motion.article>

    );

}