'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { SplashTerminal } from '@/components/splash/splash-terminal';
import { siteConfig } from '@/content/site';
import { cn } from '@/lib/utils';

export type SplashStage = {
    to: number;
    durationMs: number;
    ease: (t: number) => number;
};

export type SplashLine = {
    at: number;
    kind: 'cmd' | 'info' | 'ok' | 'out' | 'final';
    text: string;
    lang?: string;
};

export type SplashScreenProps = {
    onDone: () => void;
    lines?: readonly SplashLine[];
    stages?: readonly SplashStage[];
    status?: string;
    loadingLabel?: string;
    skipLabel?: string;
    className?: string;
};

const HANDLE = siteConfig.name.toLowerCase().replace(/\s+/g, '.');

export const DEFAULT_STAGES: readonly SplashStage[] = [
    { to: 30, durationMs: 600, ease: (t) => 1 - (1 - t) ** 3 },
    { to: 38, durationMs: 300, ease: (t) => t * t },
    { to: 76, durationMs: 700, ease: (t) => 1 - (1 - t) ** 4 },
    { to: 86, durationMs: 300, ease: (t) => t },
    { to: 100, durationMs: 450, ease: (t) => 1 - (1 - t) ** 2 },
];

export const DEFAULT_LINES: readonly SplashLine[] = [
    { at: 0, kind: 'cmd', text: `ssh ${HANDLE}@kathmandu.np` },
    { at: 6, kind: 'info', text: 'establishing secure channel · tls 1.3' },
    { at: 12, kind: 'ok', text: 'handshake complete' },
    { at: 18, kind: 'cmd', text: 'whoami' },
    { at: 24, kind: 'out', text: `${siteConfig.name} — Full Stack Developer` },
    { at: 30, kind: 'cmd', text: './stack --verify' },
    { at: 36, kind: 'ok', text: 'frontend  react · next.js · typescript' },
    { at: 45, kind: 'ok', text: 'backend   spring boot · node.js · express' },
    { at: 54, kind: 'ok', text: 'data      postgresql · mysql · mongodb · redis' },
    { at: 63, kind: 'ok', text: 'auth      jwt · oauth · rbac' },
    { at: 72, kind: 'cmd', text: 'cat location.txt' },
    { at: 78, kind: 'out', text: 'नमस्ते · Kathmandu, Nepal · open to full-time roles', lang: 'ne' },
    { at: 90, kind: 'final', text: 'ACCESS GRANTED' },
];

export const DEFAULT_STATUS = 'Open to full-time roles';

type Phase = 'run' | 'fade' | 'lift';

function countVisible(lines: readonly SplashLine[], value: number) {
    let count = 0;
    while (count < lines.length && lines[count]!.at <= value) count += 1;
    return count;
}

function MatrixRain() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const glyphs = '01ABCDEF<>/{}[]$#=+';
        const color = getComputedStyle(canvas).getPropertyValue('--brand').trim() || '#3291ff';
        let size = 16;
        let drops: number[] = [];
        let raf = 0;
        let last = 0;

        const resize = () => {
            size = window.innerWidth < 640 ? 14 : 18;
            canvas.width = canvas.clientWidth;
            canvas.height = canvas.clientHeight;
            drops = Array.from({ length: Math.ceil(canvas.width / size) }, () => Math.random() * -30);
            ctx.font = `${size}px monospace`;
        };

        const draw = (now: number) => {
            raf = requestAnimationFrame(draw);
            if (now - last < 56) return;
            last = now;

            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = 'rgba(0,0,0,0.14)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = color;

            for (let i = 0; i < drops.length; i += 1) {
                const y = drops[i]!;
                if (y >= 0) ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)]!, i * size, y * size);
                drops[i] = y * size > canvas.height && Math.random() > 0.975 ? Math.random() * -12 : y + 1;
            }
        };

        resize();
        raf = requestAnimationFrame(draw);
        window.addEventListener('resize', resize);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full opacity-20" />;
}

export function SplashScreen({
    onDone,
    lines = DEFAULT_LINES,
    stages = DEFAULT_STAGES,
    status = DEFAULT_STATUS,
    loadingLabel = 'Loading portfolio',
    skipLabel = 'Skip',
    className,
}: SplashScreenProps) {
    const [visible, setVisible] = useState(0);
    const [phase, setPhase] = useState<Phase>('run');
    const barRef = useRef<HTMLDivElement>(null);
    const valueRef = useRef<HTMLSpanElement>(null);
    const skipRef = useRef<HTMLButtonElement>(null);
    const visibleRef = useRef(0);
    const finished = useRef(false);
    const timers = useRef<number[]>([]);
    const onDoneRef = useRef(onDone);

    useEffect(() => {
        onDoneRef.current = onDone;
    }, [onDone]);

    const paint = useCallback(
        (value: number) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${value / 100})`;
            if (valueRef.current) valueRef.current.textContent = String(Math.round(value)).padStart(3, '0');
            const next = countVisible(lines, value);
            if (next !== visibleRef.current) {
                visibleRef.current = next;
                setVisible(next);
            }
        },
        [lines],
    );

    const exit = useCallback(() => {
        if (finished.current) return;
        finished.current = true;
        paint(100);
        setPhase('fade');
        timers.current.push(
            window.setTimeout(() => setPhase('lift'), 450),
            window.setTimeout(() => onDoneRef.current(), 1250),
        );
    }, [paint]);

    useEffect(() => {
        const html = document.documentElement;
        const previousOverflow = html.style.overflow;
        html.style.overflow = 'hidden';
        skipRef.current?.focus({ preventScroll: true });

        return () => {
            html.style.overflow = previousOverflow;
            timers.current.forEach((id) => window.clearTimeout(id));
            timers.current = [];
        };
    }, []);

    useEffect(() => {
        let raf = 0;
        let index = 0;
        let from = 0;
        let start = performance.now();

        const tick = (now: number) => {
            if (finished.current) return;
            const stage = stages[index];

            if (!stage) {
                timers.current.push(window.setTimeout(exit, 500));
                return;
            }

            const t = Math.min(1, (now - start) / stage.durationMs);
            paint(from + (stage.to - from) * stage.ease(t));

            if (t >= 1) {
                from = stage.to;
                index += 1;
                start = now;
            }

            raf = requestAnimationFrame(tick);
        };

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') exit();
        };

        raf = requestAnimationFrame(tick);
        window.addEventListener('keydown', onKey);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('keydown', onKey);
        };
    }, [exit, paint, stages]);

    const shown = lines.slice(0, visible);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={loadingLabel}
            data-phase={phase}
            className={cn(
                'splash-root group fixed inset-0 z-110 overflow-hidden bg-background font-mono will-change-transform transition-transform duration-800 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none data-[phase=lift]:-translate-y-full',
                className,
            )}
        >
            <MatrixRain />
            <div className="splash-glow absolute inset-0" aria-hidden="true" />
            <div className="splash-scan absolute inset-0" aria-hidden="true" />
            <div className="splash-vignette absolute inset-0" aria-hidden="true" />
            <p role="status" className="sr-only">
                {loadingLabel}
            </p>

            <div className="relative flex h-dvh w-screen flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] transition-[opacity,transform] duration-300 group-data-[phase=fade]:scale-[0.985] group-data-[phase=fade]:opacity-0 group-data-[phase=lift]:opacity-0">
                <SplashTerminal
                    handle={HANDLE}
                    status={status}
                    skipLabel={skipLabel}
                    loadingLabel={loadingLabel}
                    lines={shown}
                    running={phase === 'run'}
                    onSkip={exit}
                    skipRef={skipRef}
                    barRef={barRef}
                    valueRef={valueRef}
                />
            </div>
        </div>
    );
}
