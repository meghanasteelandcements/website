import "./Testimonials.css";

import { useEffect, useState } from "react";

import Reveal from "../../components/Reveal/Reveal";
import testimonials from "./TestimonialsData";

import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

export default function Testimonials() {

    const [rawCurrent, setCurrent] = useState(0);

    const [cardsPerView, setCardsPerView] = useState(3);

    /* ==========================================
    RESPONSIVE CARDS PER VIEW
    ========================================== */

    useEffect(() => {

        function updateCards() {

            if (window.innerWidth < 768) {

                // Mobile
                setCardsPerView(1);

            }

            else if (window.innerWidth < 1100) {

                // Tablet
                setCardsPerView(2);

            }

            else {

                // Desktop / Laptop
                setCardsPerView(3);

            }

        }

        updateCards();

        window.addEventListener(
            "resize",
            updateCards
        );

        return () => {

            window.removeEventListener(
                "resize",
                updateCards
            );

        };

    }, []);

    const totalPages = Math.ceil(

        testimonials.length / cardsPerView

    );

    // Derived, not stored: if the viewport change shrinks totalPages
    // below the stored page index, clamp it during render instead of
    // scheduling a second render via a setState-in-effect.
    const current = Math.min(rawCurrent, totalPages - 1);

    /* ==========================================
    AUTO SLIDE
    ========================================== */

    useEffect(() => {

        const timer = setInterval(() => {

            setCurrent(prev =>

                prev === totalPages - 1

                    ? 0

                    : prev + 1

            );

        }, 6000);

        return () => clearInterval(timer);

    }, [totalPages]);

    /* ==========================================
    CONTROLS
    ========================================== */

    function nextSlide() {

        setCurrent(prev =>

            prev === totalPages - 1

                ? 0

                : prev + 1

        );

    }

    function prevSlide() {

        setCurrent(prev =>

            prev === 0

                ? totalPages - 1

                : prev - 1

        );

    }

    return (

        <section
            className="testimonials"
            id="testimonials"
        >

            <div className="container">

                {/* ======================================
                HEADER
                ====================================== */}

                <Reveal className="testimonials-header">

                    {/* <p className="section-label">

                        CUSTOMER TESTIMONIALS

                    </p> */}

                    <h2>

                        Loved by Customers

                        <br />

                        <span>

                            Across Bangalore

                        </span>

                    </h2>

                    <div className="heading-divider">

                        <span></span>

                        <div className="diamond"></div>

                        <span></span>

                    </div>

                    <p className="section-description">

                        We take pride in delivering premium products
                        and exceptional customer service.
                        Here's what homeowners across Bangalore
                        have to say about their experience with
                        Meghana Steel &amp; Cements.

                    </p>

                </Reveal>

                {/* ======================================
                SLIDER
                ====================================== */}

                <div className="testimonial-slider">

                    <div
                        className="testimonial-track"
                        style={{
                            transform: `translateX(-${current * 100}%)`
                        }}
                    >

                        {

                            Array.from({

                                length: totalPages

                            }).map((_, page) => (

                                <div
                                    className="testimonial-page"
                                    key={page}
                                >

                                    {

                                        testimonials

                                            .slice(

                                                page * cardsPerView,

                                                (page + 1) * cardsPerView

                                            )

                                            .map(card => (

                                                <div
                                                    className="testimonial-card"
                                                    key={card.id}
                                                >

                                                    <div className="quote">

                                                        “

                                                    </div>

                                                    <p className="review">

                                                        {card.review}

                                                    </p>

                                                    <div className="review-line"></div>

                                                    <div className="customer">

                                                        <img
                                                            src={card.image}
                                                            alt={card.name}
                                                        />

                                                        <div>

                                                            <h4>

                                                                {card.name}

                                                            </h4>

                                                            <span>

                                                                {card.area}

                                                            </span>

                                                        </div>

                                                    </div>

                                                </div>

                                            ))

                                    }

                                </div>

                            ))

                        }

                    </div>

                </div>

                {/* ======================================
                CONTROLS
                ====================================== */}

                <div className="testimonial-controls">

                    <button
                        onClick={prevSlide}
                        aria-label="Previous testimonials"
                    >

                        <HiChevronLeft />

                    </button>

                    <div className="dots">

                        {

                            Array.from({

                                length: totalPages

                            }).map((_, index) => (

                                <button

                                    key={index}

                                    className={

                                        current === index

                                            ? "dot active"

                                            : "dot"

                                    }

                                    onClick={() =>

                                        setCurrent(index)

                                    }

                                    aria-label={`Go to testimonial page ${index + 1}`}

                                    aria-current={current === index}

                                />

                            ))

                        }

                    </div>

                    <button
                        onClick={nextSlide}
                        aria-label="Next testimonials"
                    >

                        <HiChevronRight />

                    </button>

                </div>

                {/* ======================================
                FOOTER
                ====================================== */}

                <p className="testimonial-footer">

                    Real experiences from real homes

                    <span>

                        {" "}across Bangalore.

                    </span>

                </p>

            </div>

        </section>

    );

}