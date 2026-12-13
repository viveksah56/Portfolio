'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ScrollRevealProps = {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    x?: number;
    scale?: number;
    duration?: number;
    amount?: number;
    once?: boolean;
};

export function ScrollReveal({
                                 children,
                                 className,
                                 delay = 0,
                                 y = 16,
                                 x = 0,
                                 scale = 1,
                                 duration = 0.5,
                                 amount = 0.1,
                                 once = true,
                             }: ScrollRevealProps) {
    const reduce = useReducedMotion();

    return (
        <motion.div
            data-scroll-reveal
            className={cn('focus-within:opacity-100! focus-within:transform-none! motion-reduce:opacity-100! motion-reduce:transform-none!', className)}
            initial={reduce ? false : { opacity: 0, y, x, scale }}
            whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            viewport={{ once, amount, margin: '0px 0px -4% 0px' }}
            transition={{
                duration: reduce ? 0 : duration,
                delay: reduce ? 0 : delay / 1000,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    );
}

export default ScrollReveal;