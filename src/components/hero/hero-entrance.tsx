'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useSplash } from '@/components/splash/splash-provider';

gsap.registerPlugin(useGSAP);

export default function HeroEntrance({ children, className }: { children: ReactNode; className?: string }) {
    const root = useRef<HTMLDivElement>(null);
    const { isVisible } = useSplash();

    useGSAP(() => {
        if (isVisible) return;

        const media = gsap.matchMedia();
        media.add('(prefers-reduced-motion: no-preference)', () => {
            const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
            timeline
                .fromTo('[data-hero-enter]', { y: 14, opacity: 0.65 }, {
                    y: 0, opacity: 1, duration: 0.48, stagger: 0.075, clearProps: 'opacity,transform',
                })
                .fromTo('[data-hero-profile]', { y: 20, opacity: 0.55 }, {
                    y: 0, opacity: 1, duration: 0.65, clearProps: 'opacity,transform',
                }, 0.13)
                .fromTo('.hero-underline', { scaleX: 0 }, {
                    scaleX: 1, duration: 0.58, clearProps: 'transform',
                }, 0.2);
        }, root);

        return () => media.revert();
    }, { scope: root, dependencies: [isVisible], revertOnUpdate: true });

    return <div ref={root} className={className}>{children}</div>;
}
