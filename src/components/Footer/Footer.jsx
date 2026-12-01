import "./Footer.css";

import { FaInstagram, FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

import SmartLink from "../SmartLink/SmartLink";
import { MAIN_NAV } from "../../config/navigation";
import { SITE, whatsappLink } from "../../config/site";

function socialLinks() {
    const all = [
        { label: "Instagram", href: SITE.social.instagram, icon: <FaInstagram /> },
        { label: "Facebook", href: SITE.social.facebook, icon: <FaFacebookF /> },
        { label: "LinkedIn", href: SITE.social.linkedin, icon: <FaLinkedinIn /> },
    ].filter((s) => s.href && s.href !== "#");

    // WhatsApp always works, so it is always shown
    all.push({ label: "WhatsApp", href: whatsappLink(), icon: <FaWhatsapp /> });
    return all;
}

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <h3 className="footer-brand">
                            <span className="logo-mayuri">Meghana</span>{" "}
                            <span className="logo-ceramics">Steel &amp; Cements</span>
                        </h3>
                        <p>
                            Quality steel, trusted cement, and essential construction materials
                            for stronger foundations and lasting structures.
                        </p>
                    </div>

                    <nav aria-label="Footer">
                        <h4>Quick Links</h4>
                        <ul>
                            {MAIN_NAV.map((item) => (
                                <li key={item.label}>
                                    <SmartLink
                                        to={item.hash ? { pathname: item.to, hash: `#${item.hash}` } : item.to}
                                    >
                                        {item.label}
                                    </SmartLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h4>Contact</h4>
                        <p>Bengaluru, Karnataka</p>
                        <p>
                            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                        </p>
                        <p>
                            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                        </p>
                    </div>
                </div>

                <div className="footer-socials">
                    {socialLinks().map((social) => (
                        <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            className="footer-social-icon"
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>

                <div className="footer-bottom">
                    © {new Date().getFullYear()} Meghana Steel &amp; Cements. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
