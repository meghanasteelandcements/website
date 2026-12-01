import "./Contact.css";

import {
    HiOutlineLocationMarker,
    HiOutlinePhone,
    HiOutlineMail,
    HiOutlineClock
} from "react-icons/hi";

import {
    HiArrowTopRightOnSquare
} from "react-icons/hi2";

import Reveal from "../../components/Reveal/Reveal";
import Button from "../../components/Button/Button";
import { SITE } from "../../config/site";

export default function Contact() {
    return (
        <section className="contact" id="contact">
            <div className="container">
                {/* Header */}
                <Reveal className="contact-header">
                    {/* <p className="section-label">CONTACT US</p> */}
                    <h2>
                        {/* Visit Our <br /> */}
                        <span>Contact Us</span>
                    </h2>
                    <div className="heading-divider">
                        <span></span>
                        <div className="diamond"></div>
                        <span></span>
                    </div>
                    <p className="section-description">
                        Discover quality steel, cement, and essential construction materials from trusted brands.
                        Our team is here to help you find the right products for your construction needs.
                    </p>
                </Reveal>

                {/* Content */}
                <div className="contact-grid">
                    {/* Map */}
                    <Reveal className="contact-map" y={32}>
                        <iframe
                            title="Meghana Steel & Cements"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.9882836620536!2d77.53366387320828!3d12.90847441626304!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f8ef449dc6d%3A0xb01e17e858bacff8!2sJSW%20Neosteel%20Shop%20(Meghana%20Steel%20%26%20Cements)!5e0!3m2!1sen!2sin!4v1793985714862!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                    </Reveal>

                    {/* Info Card */}
                    <Reveal as="div" className="contact-card" delay={0.1}>
                        <h3>Visit Us</h3>
                        <p className="contact-intro">
                         We'd love to help you find the right steel, cement, and construction
                         materials from trusted brands, ensuring quality and reliability for 
                         every building project.
                        </p>

                        <div className="contact-item">
                            <div className="contact-icon">
                                <HiOutlineLocationMarker />
                            </div>
                            <div>
                                <h4>Address</h4>
                                <p>
                                    Meghana Steel & Cements, PP Layout, Bengaluru, Karnataka
                                </p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-icon">
                                <HiOutlinePhone />
                            </div>
                            <div>
                                <h4>Phone</h4>
                                <p><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-icon">
                                <HiOutlineMail />
                            </div>
                            <div>
                                <h4>Email</h4>
                                <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-icon">
                                <HiOutlineClock />
                            </div>
                            <div>
                                <h4>Office Hours</h4>
                                <p>
                                    Mon – Sat: 7 AM – 7:00 PM <br />
                                    Sun: 7 AM – 12 PM
                                </p>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="contact-buttons">
                            {/* Native <a> tag guarantees target="_blank" works directly */}
                            <a
                                href={SITE.directionsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                            >
                                Get Directions
                                <HiArrowTopRightOnSquare />
                            </a>

                            <Button
                                variant="secondary"
                                href={SITE.phoneHref}
                            >
                                Call Now
                                <HiOutlinePhone />
                            </Button>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}