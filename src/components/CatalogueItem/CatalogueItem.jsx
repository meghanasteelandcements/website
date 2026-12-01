import "./CatalogueItem.css";

import { useState } from "react";
import { HiOutlineChatAlt2 } from "react-icons/hi";

import Button from "../Button/Button";
import { whatsappLink } from "../../config/site";

const HIDDEN_FIELDS = ["image", "photo", "name", "product", "description"];

function pick(product, keys) {
    for (const key of Object.keys(product)) {
        if (keys.includes(key.toLowerCase()) && String(product[key]).trim()) {
            return String(product[key]).trim();
        }
    }
    return "";
}

export default function CatalogueItem({ product, category, categoryTitle, showImage = true }) {
    const [imageFailed, setImageFailed] = useState(false);

    const imageFile = pick(product, ["image", "photo"]);
    const name = pick(product, ["name", "product"]) || "Unnamed Product";
    const description = pick(product, ["description"]);

    const hasImage = showImage && imageFile && !imageFailed;

    const details = Object.entries(product).filter(
        ([key, value]) =>
            !HIDDEN_FIELDS.includes(key.toLowerCase()) &&
            !key.startsWith("__") &&
            String(value ?? "").trim() !== ""
    );

    const enquiry = whatsappLink(
        `Hello, I would like to enquire about ${name} (${categoryTitle}).`
    );

    return (
        <article className={`catalogue-item${hasImage ? "" : " catalogue-item--text"}`}>
            {hasImage && (
                <div className="catalogue-item-image">
                    <img
                        src={`/images/catalogue/${category}/${imageFile}`}
                        alt={name}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageFailed(true)}
                    />
                </div>
            )}

            <div className="catalogue-item-content">
                <h3>{name}</h3>

                {description && <p className="catalogue-item-description">{description}</p>}

                {details.length > 0 && (
                    <dl className="catalogue-details">
                        {details.map(([key, value]) => (
                            <div className="catalogue-detail" key={key}>
                                <dt>{key}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                <div className="catalogue-actions">
                    <Button variant="secondary" href={enquiry}>
                        Enquire
                        <HiOutlineChatAlt2 />
                    </Button>
                </div>
            </div>
        </article>
    );
}
