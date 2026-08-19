import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactElement, ReactNode } from "react";

type Props = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  /** Seconds. */
  delay?: number;
  /** Pixels the element rises from. 0 = fade only. */
  y?: number;
  /** Render as a different tag: "section" | "li" | ... */
  as?: "div" | "section" | "li" | "article" | "span" | "figure";
  once?: boolean;
};

/**
 * Enter-on-scroll reveal that is a no-op under prefers-reduced-motion. Use for content
 * that is genuinely below the fold; never wrap the hero H1 or the primary CTA (LCP/INP).
 */
export function Reveal({ children, delay = 0, y = 18, as = "div", once = true, ...rest }: Props): ReactElement {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;
  if (reduce) {
    return <Tag {...rest}>{children}</Tag>;
  }
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
