
"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export const transition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...transition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GithubMark({ size = 21 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.75.5 12.25c0 5.2 3.4 9.62 8.1 11.18.6.11.82-.27.82-.59v-2.08c-3.3.74-4-1.44-4-1.44-.55-1.4-1.34-1.78-1.34-1.78-1.1-.76.08-.75.08-.75 1.22.09 1.86 1.28 1.86 1.28 1.08 1.9 2.83 1.35 3.52 1.03.11-.8.42-1.35.77-1.66-2.64-.3-5.42-1.35-5.42-6 0-1.33.46-2.42 1.22-3.27-.12-.3-.53-1.55.12-3.23 0 0 .99-.33 3.24 1.25a11.1 11.1 0 0 1 5.9 0c2.25-1.58 3.24-1.25 3.24-1.25.65 1.68.24 2.93.12 3.23.76.85 1.22 1.94 1.22 3.27 0 4.66-2.79 5.7-5.44 6 .43.38.82 1.12.82 2.27v3.36c0 .32.22.7.83.58a11.76 11.76 0 0 0 8.08-11.18C23.5 5.75 18.35.5 12 .5Z" />
    </svg>
  );
}
