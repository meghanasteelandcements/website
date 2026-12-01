import "./Hero.css";

import { motion } from "framer-motion";
import heroImage from "../../assets/images/hero/hero-img.webp";

import Button from "../../components/Button/Button";
import { HiArrowRight, HiOutlineLocationMarker } from "react-icons/hi";

// Staggered entrance for the hero content — tweak durations/offsets
// here to change the feel of the page's very first impression.
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* ============ LEFT CONTENT ============ */}
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            {/* Top label + line */}
            <motion.div
              className="hero-label"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <span>CRAFTING STRENGTH FOR A BETTER TOMORROW</span>
              <div className="label-line"></div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="hero-title"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
            >
              Meghana
              <br />
              <span className="hero-title-accent">Steel & Cements</span>
            </motion.h1>

            {/* Divider */}
            <motion.div
              className="hero-divider"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
            >
              <span></span>
              <p>Explore Our Product Range</p>
              <span></span>
            </motion.div>

            {/* Description */}
            <motion.p
              className="hero-description"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
            >
              Premium quality TMT steel, cement brands, and construction
              materials engineered to build stronger, safer and more durable
              structures.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="hero-buttons"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
            >
              <Button to={{ pathname: "/", hash: "#products" }}>
                View Products
                <HiArrowRight />
              </Button>

              <Button variant="secondary" to={{ pathname: "/", hash: "#contact" }}>
                Visit Office
                <HiOutlineLocationMarker />
              </Button>
            </motion.div>

            {/* Scroll Indicator (kept from the previous hero) */}
            <motion.div
              className="scroll-indicator"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.5}
            >
              <div className="scroll-track">
                <div className="scroll-dot"></div>
              </div>
              <span>Scroll Down</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ============ RIGHT IMAGE PANEL ============ */}
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Photo, clipped with a large curve on its left edge */}
        <div className="hero-image-frame">
          <img
            src={heroImage}
            alt="Modern building with TMT steel bars and cement bags"
            className="hero-image"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-image-blur"></div>
        </div>

        {/* Thin amber arc that follows the curve, with a dot on it */}
        <div className="hero-arc" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M35.2 0 A35.2 100 0 0 0 0 100" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="hero-arc-dot"></span>
        </div>
      </motion.div>
    </section>
  );
}
