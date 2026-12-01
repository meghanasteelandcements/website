import "./About.css";

import Reveal from "../../components/Reveal/Reveal";
import showroomImage from "../../assets/images/about/aboutImage.webp";

import {
    HiOutlineBadgeCheck,
    HiOutlineHome,
    HiOutlineLocationMarker,
    HiOutlineOfficeBuilding,
    HiOutlineSupport,
    HiOutlineShieldCheck,
} from "react-icons/hi";

const features = [
    {
        icon: <HiOutlineBadgeCheck />,
        text: "Authorised dealerships for JSW NeoSteel, Kamdhenu NXT, Sree Rama, RD and more."
    },
    {
        icon: <HiOutlineHome />,
        text: "Authorised dealerships for Maha Cement, Ramco, Zuari and other leading cement brands."
    },
    {
        icon: <HiOutlineOfficeBuilding />,
        text: "Building customer confidence through consistent quality and dependable service."
    },
    {
        icon: <HiOutlineLocationMarker />,
        text: "Supplying quality steel and cement to customers across Bengaluru."
    }
];

// const statistics = [
//     {
//         value: "20+",
//         label: "Brands",
//         icon: <HiOutlineTag />
//     },
//     {
//         value: "4",
//         label: "Floors",
//         icon: <HiOutlineOfficeBuilding />
//     },
//     {
//         value: "10 km",
//         label: "Service Radius",
//         icon: <HiOutlineLocationMarker />
//     },
//     {
//         value: "1000+",
//         label: "Products",
//         icon: <HiOutlineCube />
//     }
// ];

const highlights = [
    {
        number: "01",
        icon: <HiOutlineOfficeBuilding />,
        title: "25+ Years of Experience",
        description:
            "Since 1999, we've built lasting customer trust by supplying quality steel and cement from trusted brands. "
    },
    {
        number: "02",
        icon: <HiOutlineShieldCheck />,
        title: "Trusted Brand Partnerships",
        description:
            "Choose from leading steel brands like JSW NeoSteel, Kamdhenu NXT, Sree Rama and RD, alongside trusted cement brands like Maha Cement, Ramco and Zuari, ensuring quality and reliability for every project."
    },
    {
        number: "03",
        icon: <HiOutlineSupport />,
        title: "Quality & Reliable Supply",
        description:
            "From product selection to timely supply, we provide dependable service and quality construction materials to builders, contractors and customers across Bengaluru."
    }
];

export default function About() {
    return (
        <section className="about" id="about">
            <div className="container">
                {/* TOP */}
                <div className="about-top">
                    {/* IMAGE */}
                    <Reveal className="about-image-wrapper" y={32}>
                        <img
                            src={showroomImage}
                            alt="Meghana Steel & Cements office and stock yard" loading="lazy" decoding="async"
                            className="about-image"
                        />
                    </Reveal>

                    {/* CONTENT */}
                    <Reveal className="about-content" delay={0.1}>
                        <div className="about-label">
                            {/* <span>ABOUT MEGHANA STEEL & CEMENTS</span> */}
                            <div className="label-line"></div>
                        </div>

                        <h2 className="about-title">
                            Built on Quality.
                            <br />
                            Trusted Across Bengaluru.
                        </h2>

                        <div className="about-divider">
                            <span></span>
                        </div>

                        <p className="about-intro">
                            Establisdhed in 1999, located at PP Layout, Uttarahalli – Kengeri Main Road, 
                            our store offers a wide range of premium steel, cement and construction materials,
                            bringing trusted brands and dependable building solutions under one roof.
                        </p>

                        <div className="about-features">
                            {features.map((item, index) => (
                                <div className="feature" key={index}>
                                    <div className="feature-icon">
                                        {item.icon}
                                    </div>
                                    <p>{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>

                {/* STATS */}
                {/* <div className="about-stats">
                    {statistics.map((item, index) => (
                        <Reveal as="div" className="stat" key={index} delay={index * 0.08}>
                            <div className="stat-icon">
                                {item.icon}
                            </div>
                            <h3>{item.value}</h3>
                            <span>{item.label}</span>
                        </Reveal>
                    ))}
                </div> */}

                {/* BOTTOM */}
                <div className="about-bottom">
                    <Reveal className="about-label center">
                        {/* <div className="label-line"></div> */}
                        {/* <span>WHAT SETS US APART</span> */}
                        {/* <div className="label-line"></div> */}
                    </Reveal>

                    <Reveal as="h2" className="bottom-title" delay={0.1}>
                        Why Homeowners & Builders Choose Us
                    </Reveal>

                    <div className="highlight-grid">
                        {highlights.map((item, index) => (
                            <Reveal
                                as="div"
                                className="highlight-card"
                                key={item.number}
                                delay={index * 0.1}
                            >
                                <div className="highlight-header">
                                    <div className="highlight-icon">
                                        {item.icon}
                                    </div>
                                    <span>{item.number}</span>
                                </div>
                                <h3>{item.title}</h3>
                                <div className="card-divider"></div>
                                <p>{item.description}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}