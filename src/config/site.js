/**
 * Central business details. Edit once here — Navbar, Footer, Contact,
 * WhatsApp and the SEO tags all read from this file.
 */
export const SITE = {
    name: "Meghana Steel & Cements",
    phoneDisplay: "+91 9743665866",
    phoneHref: "tel:+919743665866",

    // WhatsApp: digits only, country code first, no "+" or spaces.
    whatsappNumber: "919743665866",

    email: "meghanasteelandcements@gmail.com",
    address: "Meghana Steel & Cements, PP Layout, Bengaluru, Karnataka",
    directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=12.908432,77.536369",

    // Replace the "#" with the real profile links. Icons whose link is
    // "#" or empty are hidden automatically so no dead links go live.
    social: {
        instagram: "",
        facebook: "",
        linkedin: "",
    },
};

export function whatsappLink(message = "") {
    const text = message ? `?text=${encodeURIComponent(message)}` : "";
    return `https://wa.me/${SITE.whatsappNumber}${text}`;
}
