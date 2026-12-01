import "./Brands.css";

import Reveal from "../../components/Reveal/Reveal";
import steelBrands from "./SteelBrandsData";
import cementBrands from "./CementBrandsData";

export default function Brands() {
    // Duplicate each array for infinite scrolling
    const marqueeSteel = [...steelBrands, ...steelBrands];
    const marqueeCement = [...cementBrands, ...cementBrands, ...cementBrands, ...cementBrands];

    return (
        <section className="brands" id="brands">
            <div className="container">
                {/* Heading */}
                <Reveal className="brands-label">
                    {/* <div className="label-line"></div> */}
                    {/* <span>OUR BRANDS</span> */}
                    {/* <div className="label-line"></div> */}
                </Reveal>

                <Reveal as="h2" delay={0.1}>
                    Trusted Brands We Offer
                </Reveal>

                <Reveal as="p" className="brands-intro" delay={0.15}>
                    We partner with India's leading steel and cement
                    manufacturers to bring you quality, strength,
                    and reliability for every construction project.
                </Reveal>
            </div>

            {/* Steel Brands — moves left */}
            <div className="brands-row">
                <div className="brands-row-label">STEEL</div>

                <div className="brands-marquee steel-marquee">
                    <div className="brands-track steel-track">
                        {marqueeSteel.map((brand, index) => (
                            <div
                                className="brand-card"
                                key={`steel-${brand.id}-${index}`}
                            >
                                <img
                                    src={brand.logo}
                                    alt={brand.name}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Cement Brands — moves right */}
            <div className="brands-row">
                <div className="brands-row-label">CEMENT</div>

                <div className="brands-marquee cement-marquee">
                    <div className="brands-track cement-track">
                        {marqueeCement.map((brand, index) => (
                            <div
                                className="brand-card"
                                key={`cement-${brand.id}-${index}`}
                            >
                                <img
                                    src={brand.logo}
                                    alt={brand.name}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}