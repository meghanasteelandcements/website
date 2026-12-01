import { Link } from "react-router-dom";

/**
 * One link component for the whole site.
 *  - "/path", "/path#hash", "#hash"  -> client-side router navigation
 *  - http(s):, tel:, mailto:, wa.me  -> normal <a> (new tab for http)
 * Pass `to` as a string or { pathname, hash }.
 */
export default function SmartLink({ to, href, children, ...rest }) {
    const target = to ?? href ?? "#";

    if (typeof target === "string" && /^(https?:|tel:|mailto:)/i.test(target)) {
        const isWeb = /^https?:/i.test(target);
        return (
            <a
                href={target}
                {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...rest}
            >
                {children}
            </a>
        );
    }

    // A bare "#hash" means "that section on the page I am already on"
    const resolved =
        typeof target === "string" && target.startsWith("#")
            ? { hash: target }
            : target;

    return (
        <Link to={resolved} {...rest}>
            {children}
        </Link>
    );
}
