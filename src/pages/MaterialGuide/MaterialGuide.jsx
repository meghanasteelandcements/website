
import "./MaterialGuide.css";

import SubNav from "../../components/SubNav/SubNav";
import SmartLink from "../../components/SmartLink/SmartLink";
import usePageMeta from "../../hooks/usePageMeta";
import { GUIDE_NAV } from "../../config/navigation";

const STEEL_GRADES = [
    {
        grade: "Fe 415",
        strength: "415 N/mm²",
        use: "Older designs; less common now",
    },
    {
        grade: "Fe 500",
        strength: "500 N/mm²",
        use: "Most houses and apartments",
    },
    {
        grade: "Fe 500D",
        strength: "500 N/mm²",
        use: "Same strength with greater ductility",
    },
    {
        grade: "Fe 550 / 550D",
        strength: "550 N/mm²",
        use: "Taller or heavier buildings",
    },
    {
        grade: "Fe 600",
        strength: "600 N/mm²",
        use: "Special structures; rarely used in homes",
    },
];

const CEMENT_TYPES = [
    {
        type: "OPC",
        standard: "IS 269",
        composition: "Clinker and gypsum",
        properties: "Gains strength quickly and releases more heat",
        use: "Slabs, columns, plaster and brickwork",
    },
    {
        type: "PPC",
        standard: "IS 1489",
        composition: "Clinker blended with fly ash",
        properties: "Slower early strength, lower heat and good durability",
        use: "Foundations, slabs and plaster",
    },
    {
        type: "PSC",
        standard: "IS 455",
        composition: "Clinker blended with slag",
        properties: "Resists salts and chemicals; lower heat",
        use: "Coastal areas and foundations in aggressive soil",
    },
];

const ESSENTIALS = [
    {
        number: "01",
        title: "Binding Wire",
        description:
            "Soft steel wire, commonly 18 gauge (about 1.2 mm), used to tie reinforcement bars together so they stay in position during concreting.",
        note: "Keep it dry to prevent rust.",
    },
    {
        number: "02",
        title: "Cover Blocks",
        description:
            "Small mortar or plastic blocks that hold reinforcement bars away from the mould. They maintain the concrete cover around the steel, protecting it from rust and fire.",
        note: "Typical cover: 20–25 mm for slabs and beams, 40 mm for columns and 50 mm for footings, as per IS 456.",
    },
    {
        number: "03",
        title: "Waterproofing",
        description:
            "Used in terraces, bathrooms, balconies, tanks and foundations. Options include integral compounds, cement-based coatings, liquid coatings, bituminous sheets and brick-bat coba.",
        note: "Pay special attention to joints, corners and pipe openings. A water-ponding test is advised before tiling.",
    },
    {
        number: "04",
        title: "Sand & Stone Chips",
        description:
            "These form most of the concrete volume. M-sand, made by crushing hard rock, is widely used in Karnataka where river sand is scarce.",
        note: "Both should follow IS 383:2016 and be free of mud, clay and dust.",
    },
];

export default function MaterialGuide() {

    usePageMeta(
        "Material Guide | Meghana Steel & Cements",
        "A practical guide to steel grades, cement types and construction essentials for home builders in Karnataka."
    );

    return (
        <div className="material-guide-page">

                {/* ==========================================
                    HERO
                ========================================== */}

                <section className="material-guide-hero">

                    <div className="container">

                        <nav className="breadcrumb" aria-label="Breadcrumb">
                            <SmartLink to="/">Home</SmartLink>
                            <span aria-hidden="true">/</span>
                            <span aria-current="page">Material Guide</span>
                        </nav>

                        <div className="material-guide-hero-content">

                            <p className="section-label">
                                KNOW YOUR MATERIALS
                            </p>

                            <h1>
                                Understanding
                                <span> Construction Materials</span>
                            </h1>

                            <p className="material-guide-intro">
                                A practical introduction to the materials
                                that form the foundation of every strong
                                structure. Understand what they do, how
                                they differ and where they are used.
                            </p>

                            <div className="material-guide-hero-meta">
                                <span>STEEL</span>
                                <span className="guide-meta-divider"></span>
                                <span>CEMENT</span>
                                <span className="guide-meta-divider"></span>
                                <span>CONSTRUCTION ESSENTIALS</span>
                            </div>

                        </div>

                        <div className="material-guide-hero-note">

                            <span className="guide-note-line"></span>

                            <p>
                                The structural engineer's drawings decide
                                the exact steel, cement and concrete
                                specifications for a house.
                            </p>

                        </div>

                    </div>

                </section>


                {/* ==========================================
                    STICKY GUIDE NAVIGATION
                ========================================== */}

                <SubNav
                    label="Material guide sections"
                    basePath="/material-guide"
                    items={GUIDE_NAV}
                />


                {/* ==========================================
                    STEEL
                ========================================== */}

                <section
                    className="guide-section"
                    id="steel-guide"
                >

                    <div className="container">

                        <div className="guide-section-heading">

                            <div>
                                <p className="section-label">
                                    01 / STRUCTURAL STRENGTH
                                </p>

                                <h2>
                                    Steel
                                    <span className="guide-heading-period">.</span>
                                </h2>
                            </div>

                            <p className="guide-section-summary">
                                The reinforcement that gives concrete
                                the strength to withstand pulling
                                and bending forces.
                            </p>

                        </div>


                        <div className="guide-feature-grid">

                            <article className="guide-feature-card">

                                <span className="guide-card-number">01</span>

                                <h3>Why is steel used?</h3>

                                <p>
                                    Concrete resists squeezing but is weak
                                    when pulled or bent. Steel bars are
                                    placed inside it to provide reinforcement.
                                    Together, they form RCC (reinforced
                                    cement concrete), the frame of most
                                    Indian homes.
                                </p>

                                <p className="guide-small-note">
                                    Reinforcement bars are commonly called
                                    saria or rebar.
                                </p>

                            </article>


                            <article className="guide-feature-card">

                                <span className="guide-card-number">02</span>

                                <h3>What are TMT bars?</h3>

                                <p>
                                    TMT stands for Thermo-Mechanically
                                    Treated. After rolling, the hot bar
                                    is water-cooled. This hardens its
                                    outer layer while keeping the core
                                    softer and flexible.
                                </p>

                                <p className="guide-small-note">
                                    Surface ribs help the bar grip the
                                    surrounding concrete. The standard
                                    is IS 1786.
                                </p>

                            </article>

                        </div>


                        <div className="guide-subheading">

                            <p className="section-label">
                                UNDERSTANDING GRADES
                            </p>

                            <h3>
                                What does Fe 500 mean?
                            </h3>

                            <p>
                                A grade such as Fe 500 indicates the
                                minimum strength of the bar in N/mm².
                                Fe 500 is commonly specified for houses.
                            </p>

                        </div>


                        <div className="guide-grade-explanation">

                            <div className="guide-grade-highlight">

                                <span>EXAMPLE</span>

                                <strong>Fe 500D</strong>

                                <p>
                                    The number 500 indicates minimum
                                    strength. The letter D indicates
                                    greater ductility — the bar stretches
                                    more before breaking.
                                </p>

                            </div>

                            <div className="guide-table-wrap">

                                <table className="guide-table">

                                    <thead>
                                        <tr>
                                            <th>Grade</th>
                                            <th>Minimum strength</th>
                                            <th>Typical use</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {STEEL_GRADES.map((item) => (
                                            <tr key={item.grade}>
                                                <td className="guide-table-strong">
                                                    {item.grade}
                                                </td>
                                                <td>{item.strength}</td>
                                                <td>{item.use}</td>
                                            </tr>
                                        ))}
                                    </tbody>

                                </table>

                            </div>

                        </div>


                        <div className="guide-info-strip">

                            <span className="guide-info-symbol">i</span>

                            <p>
                                Bengaluru is in the lowest-risk earthquake
                                zone. Whether D grade is needed is decided
                                by the structural engineer. The grade
                                should not be changed on site.
                            </p>

                        </div>


                        <div className="guide-subheading guide-subheading-spaced">

                            <p className="section-label">
                                SOURCE OF PRODUCTION
                            </p>

                            <h3>
                                Primary vs Secondary Steel
                            </h3>

                        </div>


                        <div className="guide-comparison-grid">

                            <article className="guide-comparison-card">

                                <span className="guide-comparison-label">
                                    PRIMARY
                                </span>

                                <h4>Primary Steel</h4>

                                <p>
                                    Made from iron ore in large integrated
                                    plants. The production route controls
                                    impurities such as sulphur and
                                    phosphorus more effectively.
                                </p>

                            </article>


                            <article className="guide-comparison-card">

                                <span className="guide-comparison-label">
                                    SECONDARY
                                </span>

                                <h4>Secondary Steel</h4>

                                <p>
                                    Made by melting scrap or sponge iron
                                    in smaller plants. Quality can vary
                                    more between manufacturers.
                                </p>

                            </article>

                        </div>


                        <p className="guide-closing-note">
                            Many engineers prefer primary steel for the
                            structural frame. In either case, check for
                            the ISI mark, grade and manufacturer's
                            test certificate.
                        </p>

                    </div>

                </section>


                {/* ==========================================
                    CEMENT
                ========================================== */}

                <section
                    className="guide-section guide-section-tinted"
                    id="cement-guide"
                >

                    <div className="container">

                        <div className="guide-section-heading">

                            <div>
                                <p className="section-label">
                                    02 / THE BINDING MATERIAL
                                </p>

                                <h2>
                                    Cement
                                    <span className="guide-heading-period">.</span>
                                </h2>
                            </div>

                            <p className="guide-section-summary">
                                The binding material that brings
                                sand and aggregates together to
                                form concrete and mortar.
                            </p>

                        </div>


                        <div className="guide-cement-intro">

                            <div>
                                <h3>How does cement work?</h3>

                                <p>
                                    Cement binds sand and stone in concrete
                                    and mortar. It hardens by reacting with
                                    water, not by drying. Its strength is
                                    tested at 28 days.
                                </p>
                            </div>

                            <div className="guide-cement-grade">

                                <span>OPC GRADES</span>

                                <strong>33 · 43 · 53</strong>

                                <p>
                                    The number indicates the minimum
                                    strength in N/mm² at 28 days.
                                </p>

                            </div>

                        </div>


                        <div className="guide-subheading">

                            <p className="section-label">
                                TYPES OF CEMENT
                            </p>

                            <h3>
                                Understanding OPC, PPC and PSC
                            </h3>

                            <p>
                                Most homes use one of these three
                                cement types. Each has different
                                properties and applications.
                            </p>

                        </div>


                        <div className="guide-table-wrap">

                            <table className="guide-table guide-cement-table">

                                <thead>
                                    <tr>
                                        <th>Type</th>
                                        <th>Made from</th>
                                        <th>What to know</th>
                                        <th>Typical use</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {CEMENT_TYPES.map((item) => (
                                        <tr key={item.type}>
                                            <td>
                                                <strong className="guide-table-strong">
                                                    {item.type}
                                                </strong>
                                                <span className="guide-standard">
                                                    {item.standard}
                                                </span>
                                            </td>
                                            <td>{item.composition}</td>
                                            <td>{item.properties}</td>
                                            <td>{item.use}</td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>


                        <div className="guide-cement-notes">

                            <div>
                                <span className="guide-note-index">01</span>
                                <p>
                                    OPC 43 is a usual choice for homes.
                                    OPC 53 gains strength faster.
                                </p>
                            </div>

                            <div>
                                <span className="guide-note-index">02</span>
                                <p>
                                    White, rapid-hardening and
                                    sulphate-resisting cements serve
                                    special requirements.
                                </p>
                            </div>

                        </div>

                    </div>

                </section>


                {/* ==========================================
                    CONSTRUCTION ESSENTIALS
                ========================================== */}

                <section
                    className="guide-section"
                    id="essentials-guide"
                >

                    <div className="container">

                        <div className="guide-section-heading">

                            <div>
                                <p className="section-label">
                                    03 / THE SUPPORTING MATERIALS
                                </p>

                                <h2>
                                    Construction
                                    <br />
                                    Essentials
                                    <span className="guide-heading-period">.</span>
                                </h2>
                            </div>

                            <p className="guide-section-summary">
                                Supporting materials that help
                                reinforcement, concrete and
                                structures perform as intended.
                            </p>

                        </div>


                        <div className="guide-essentials-grid">

                            {ESSENTIALS.map((item) => (
                                <article
                                    className="guide-essential-card"
                                    key={item.number}
                                >

                                    <span className="guide-card-number">
                                        {item.number}
                                    </span>

                                    <h3>{item.title}</h3>

                                    <p>{item.description}</p>

                                    <div className="guide-essential-note">
                                        {item.note}
                                    </div>

                                </article>
                            ))}

                        </div>

                    </div>

                </section>


                {/* ==========================================
                    PRACTICAL NOTES
                ========================================== */}

                <section
                    className="guide-section guide-section-tinted"
                    id="practical-notes"
                >

                    <div className="container">

                        <div className="guide-section-heading">

                            <div>
                                <p className="section-label">
                                    04 / BEFORE YOU BUILD
                                </p>

                                <h2>
                                    Practical
                                    <span> Notes.</span>
                                </h2>
                            </div>

                            <p className="guide-section-summary">
                                A few important considerations
                                when purchasing, storing and
                                using construction materials.
                            </p>

                        </div>


                        <div className="guide-practical-list">

                            <article>
                                <span>01</span>

                                <div>
                                    <h3>Cement storage</h3>
                                    <p>
                                        Only ISI-marked cement may be sold
                                        in India. Use it within three months
                                        of manufacture. Store bags in a dry
                                        place, off the floor and covered.
                                        Hard lumps indicate moisture entry.
                                    </p>
                                </div>
                            </article>


                            <article>
                                <span>02</span>

                                <div>
                                    <h3>Water and curing</h3>
                                    <p>
                                        Mixing water should be clean and
                                        drinkable. Concrete should be kept
                                        wet after pouring for at least
                                        7 days with OPC and 10 days with
                                        PPC or PSC, as per IS 456.
                                    </p>
                                </div>
                            </article>


                            <article>
                                <span>03</span>

                                <div>
                                    <h3>Check before purchasing</h3>
                                    <p>
                                        Check the applicable ISI marking,
                                        product grade and manufacturer's
                                        test certificate where relevant.
                                    </p>
                                </div>
                            </article>

                        </div>


                        <div className="guide-disclaimer">

                            <span className="guide-info-symbol">i</span>

                            <div>
                                <h3>A note before making decisions</h3>

                                <p>
                                    This guide is intended for general
                                    understanding of construction
                                    materials. Actual material selection,
                                    grades, quantities and specifications
                                    must follow the structural engineer's
                                    drawings and project requirements.
                                </p>
                            </div>

                        </div>

                    </div>

                </section>


                {/* ==========================================
                    BOTTOM CTA
                ========================================== */}

                <section className="guide-bottom-cta">

                    <div className="container">

                        <p className="section-label">
                            BUILD WITH CONFIDENCE
                        </p>

                        <h2>
                            The right materials make
                            <span> a stronger foundation.</span>
                        </h2>

                        <p>
                            Explore our range of steel, cement
                            and construction essentials.
                        </p>

                        <SmartLink
                            to="/products"
                            className="guide-cta-button"
                        >
                            Explore Our Products
                            <span aria-hidden="true">→</span>
                        </SmartLink>

                    </div>

                </section>

            </div>
    );
}
