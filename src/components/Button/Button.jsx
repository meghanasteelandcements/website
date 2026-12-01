import "./Button.css";

import SmartLink from "../SmartLink/SmartLink";

export default function Button({
    children,
    variant = "primary",
    href,
    to,
    onClick,
    type = "button",
}) {
    const className = `btn btn-${variant}`;

    if (href || to) {
        return (
            <SmartLink to={to ?? href} className={className} onClick={onClick}>
                {children}
            </SmartLink>
        );
    }

    return (
        <button type={type} className={className} onClick={onClick}>
            {children}
        </button>
    );
}
