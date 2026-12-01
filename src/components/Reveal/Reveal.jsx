import { motion } from "framer-motion";

/**
 * Reveal
 * Subtle fade + slide-up on scroll into view, used across sections
 * for consistent, premium motion. Tweak the defaults below to change
 * the feel site-wide.
 *
 * Props:
 *  - as: element/tag to render (default "div")
 *  - delay: seconds before the animation starts (for staggering)
 *  - y: starting vertical offset in px (default 24, keep it subtle)
 *  - className: forwarded to the wrapper
 *  - once: whether the animation only plays the first time (default true)
 */
export default function Reveal({
    children,
    as = "div",
    delay = 0,
    y = 24,
    className,
    once = true,
    ...rest
}) {
    const MotionTag = motion[as] || motion.div;

    return (
        <MotionTag
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once, amount: 0.2 }}
            transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
            {...rest}
        >
            {children}
        </MotionTag>
    );
}
