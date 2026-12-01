/**
 * ONE source of truth for every link in the site.
 *
 *  to    : route path ("/" = home page, "/products" = catalogue ...)
 *  hash  : optional section id on that page (no "#")
 *  spy   : home-page section ids that should light this item up while
 *          the visitor scrolls past them
 */

export const HOME_SECTION_IDS = [
    "home",
    "about",
    "products",
    "brands",
    "testimonials",
    "contact",
];

export const MAIN_NAV = [
    { label: "Home", to: "/", spy: ["home"] },
    { label: "About", to: "/", hash: "about", spy: ["about"] },
    { label: "Products", to: "/products", spy: ["products"] },
    { label: "Brands", to: "/", hash: "brands", spy: ["brands"] },
    { label: "Material Guide", to: "/material-guide" },
    { label: "Contact", to: "/", hash: "contact", spy: ["contact"] },
];

/** Sticky sub-menu on the Material Guide page */
export const GUIDE_NAV = [
    { id: "steel-guide", label: "Steel" },
    { id: "cement-guide", label: "Cement" },
    { id: "essentials-guide", label: "Construction Essentials" },
    { id: "practical-notes", label: "Practical Notes" },
];
