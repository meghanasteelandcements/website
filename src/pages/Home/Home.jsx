import Hero from "../../sections/Hero/Hero";
import About from "../../sections/About/About";
import Products from "../../sections/Products/Products";
import Brands from "../../sections/Brands/Brands";
import Testimonials from "../../sections/Testimonials/Testimonials";
import Contact from "../../sections/Contact/Contact";

import usePageMeta from "../../hooks/usePageMeta";

export default function Home() {
    usePageMeta(
        "Meghana Steel & Cements | TMT Steel, Cement & Construction Materials in Bengaluru",
        "Meghana Steel & Cements supplies TMT steel, cement brands and construction essentials in Bengaluru. Browse the catalogue and visit our office."
    );

    return (
        <>
            <Hero />
            <About />
            <Products />
            <Brands />
            <Testimonials />
            <Contact />
        </>
    );
}
