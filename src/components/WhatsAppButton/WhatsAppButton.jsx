import "./WhatsAppButton.css";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiX } from "react-icons/hi";

import { whatsappLink } from "../../config/site";

export default function WhatsAppButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    // Close on Escape, and lock background scroll while the modal
    // is open so the page behind it can't drift.
    useEffect(() => {
        if (!isOpen) return;

        function handleKeyDown(e) {
            if (e.key === "Escape") setIsOpen(false);
        }

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const formattedMessage =
            `-----------------------------------\n` +
            `Name: ${form.name}\n` +
            `Email: ${form.email}\n` +
            `Message: ${form.message}\n` +
            `-----------------------------------`;

        const url = whatsappLink(formattedMessage);

        window.open(url, "_blank", "noopener,noreferrer");

        setForm({ name: "", email: "", message: "" });
        setIsOpen(false);
    }

    return (
        <>
            <button
                type="button"
                className="whatsapp-trigger"
                onClick={() => setIsOpen(true)}
                aria-label="Send us a message on WhatsApp"
                aria-haspopup="dialog"
            >
                <span className="whatsapp-ring"></span>
                <span className="whatsapp-ring whatsapp-ring-delay"></span>
                <FaWhatsapp />
            </button>

            {createPortal(
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="whatsapp-backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={() => setIsOpen(false)}
                        >
                            <motion.div
                                className="whatsapp-modal"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="whatsapp-modal-title"
                                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 16, scale: 0.97 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    type="button"
                                    className="whatsapp-modal-close"
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Close"
                                >
                                    <HiX />
                                </button>

                                <div className="whatsapp-modal-header">
                                    <div className="whatsapp-modal-icon">
                                        <FaWhatsapp />
                                    </div>
                                    <h3 id="whatsapp-modal-title">Send us a Message</h3>
                                    <p>
                                        Fill in your details and we&apos;ll open WhatsApp
                                        with your message ready to send.
                                    </p>
                                </div>

                                <form className="whatsapp-form" onSubmit={handleSubmit}>
                                    <label>
                                        <span>Name</span>
                                        <input
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Your name"
                                            required
                                        />
                                    </label>

                                    <label>
                                        <span>Email</span>
                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </label>

                                    <label>
                                        <span>Message</span>
                                        <textarea
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            placeholder="Tell us what you're looking for"
                                            rows={4}
                                            required
                                        />
                                    </label>

                                    <button type="submit" className="whatsapp-submit">
                                        Send on WhatsApp
                                        <FaWhatsapp />
                                    </button>
                                </form>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
}

