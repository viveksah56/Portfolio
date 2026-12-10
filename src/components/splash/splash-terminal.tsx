'use client';

import Image from 'next/image';
import { useEffect, useRef, type CSSProperties } from 'react';
import type { SplashLine } from '@/components/splash/splash-screen';
import { cn } from '@/lib/utils';

const SECONDS_PER_PERCENT = 0.027;

function ScrambleText({ text, durationMs = 800 }: { text: string; durationMs?: number }) {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const charset = 'ABCDEF0123456789#$%&*<>/';
        const start = performance.now();
        let raf = 0;

        const step = (now: number) => {
            const t = Math.min(1, (now - start) / durationMs);
            const reveal = Math.floor(t * text.length);
            let out = '';
            for (let i = 0; i < text.length; i += 1) {
                const char = text[i]!;
                out += i < reveal || char === ' ' ? char : charset[Math.floor(Math.random() * charset.length)];
            }
            element.textContent = out;
            if (t < 1) raf = requestAnimationFrame(step);
        };

        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [text, durationMs]);

    return <span ref={ref}>{text}</span>;
}

function TerminalLine({ line }: { line: SplashLine }) {
    const time = (line.at * SECONDS_PER_PERCENT).toFixed(3);

    let tag = '';
    if (line.kind === 'cmd') tag = '$';
    else if (line.kind === 'ok') tag = 'OK';
    else if (line.kind === 'info') tag = 'INFO';
    else if (line.kind === 'final') tag = '>';

    const tagClass =
        line.kind === 'info'
            ? 'border-border/80 bg-background/70 text-muted-foreground'
            : line.kind === 'ok'
              ? 'border-brand/30 bg-brand/10 text-brand'
              : 'text-brand';

    let body;
    if (line.kind === 'cmd') {
        body = (
            <span className="term-type text-foreground" style={{ '--n': line.text.length } as CSSProperties}>
                {line.text}
            </span>
        );
    } else if (line.kind === 'final') {
        body = (
            <span className="font-semibold tracking-[0.2em] text-brand">
                <ScrambleText text={line.text} />
            </span>
        );
    } else {
        body = (
            <span
                lang={line.lang}
                className={cn(
                    'min-w-0 break-words',
                    line.kind === 'out' ? 'text-foreground/90' : 'text-muted-foreground',
                )}
            >
                {line.text}
            </span>
        );
    }

    return (
        <p className="term-line flex items-baseline gap-2 sm:gap-3">
            <span className="hidden w-[7ch] shrink-0 text-[11px] text-muted-foreground/45 tabular-nums select-none sm:inline">
                {time.padStart(6, ' ')}s
            </span>
            {line.kind === 'ok' || line.kind === 'info' ? (
                <span
                    className={cn(
                        'inline-flex w-11 shrink-0 items-center justify-center rounded-md border px-1 py-0.5 text-[10px] font-semibold tracking-wider select-none',
                        tagClass,
                    )}
                >
                    {tag}
                </span>
            ) : (
                <span className={cn('w-11 shrink-0 text-center font-semibold select-none', tagClass)}>{tag}</span>
            )}
            {body}
        </p>
    );
}

type SplashTerminalProps = {
    handle: string;
    status: string;
    skipLabel: string;
    loadingLabel: string;
    lines: readonly SplashLine[];
    running: boolean;
    onSkip: () => void;
    skipRef: React.RefObject<HTMLButtonElement | null>;
    barRef: React.RefObject<HTMLDivElement | null>;
    valueRef: React.RefObject<HTMLSpanElement | null>;
};

export function SplashTerminal({
    handle,
    status,
    skipLabel,
    loadingLabel,
    lines,
    running,
    onSkip,
    skipRef,
    barRef,
    valueRef,
}: SplashTerminalProps) {
    return (
        <div className="relative isolate flex h-full w-full flex-col overflow-hidden bg-card/75 backdrop-blur-md">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 -z-10 size-64 rounded-full bg-brand/15 blur-3xl"
            />

            {/* Window chrome */}
            <div className="flex items-center justify-between gap-3 border-b border-border/80 bg-foreground/4 px-4 py-3 sm:px-8 sm:py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                    <span aria-hidden="true" className="hidden gap-1.5 sm:flex">
                        <i className="size-2.5 rounded-full bg-foreground/15" />
                        <i className="size-2.5 rounded-full bg-foreground/15" />
                        <i className="size-2.5 rounded-full bg-brand" />
                    </span>
                    <Image
                        src="/brand/bibek-sah-icon.svg"
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="size-4.5 shrink-0 rounded"
                    />
                    <span className="min-w-0 truncate text-[11px] text-muted-foreground sm:text-xs">
                        <span className="text-brand">{handle}</span>@portfolio — zsh
                    </span>
                </div>

                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    <span className="hidden items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-[11px] font-medium text-brand md:inline-flex">
                        <span className="relative flex size-1.5">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-70 motion-reduce:animate-none" />
                            <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
                        </span>
                        {status}
                    </span>
                    <button
                        ref={skipRef}
                        type="button"
                        onClick={onSkip}
                        className="inline-flex h-8 items-center rounded-full border border-border/80 bg-background/80 px-3 text-[11px] font-medium text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                    >
                        {skipLabel}
                        <kbd className="ml-1.5 hidden text-[10px] opacity-60 sm:inline">ESC</kbd>
                    </button>
                </div>
            </div>

            {/* Session telemetry bar */}
            <div className="hidden items-center justify-between gap-4 border-b border-border/50 bg-background/40 px-4 py-2 text-[10px] tracking-[0.16em] text-muted-foreground/70 uppercase sm:flex sm:px-8">
                <span>Session · TLS 1.3</span>
                <span>Kathmandu · NP</span>
                <span>Next.js · React 19</span>
            </div>

            {/* Console stream */}
            <div
                aria-hidden="true"
                className="term-body mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col justify-end gap-2 overflow-hidden px-4 py-5 text-[11.5px] leading-relaxed sm:px-8 sm:py-8 sm:text-[13px]"
            >
                {lines.map((line, index) => (
                    <TerminalLine key={`${index}-${line.text}`} line={line} />
                ))}
                {running ? (
                    <p className="flex items-center gap-2 sm:gap-3">
                        <span className="hidden w-[7ch] shrink-0 sm:inline" />
                        <span className="w-11 shrink-0 text-center font-semibold text-brand select-none">$</span>
                        <span className="term-cursor" />
                    </p>
                ) : null}
            </div>

            {/* Integrated progress footer */}
            <div className="border-t border-border/80 bg-foreground/3 px-4 py-4 sm:px-8 sm:py-5">
                <div className="mx-auto w-full max-w-5xl">
                    <div className="mb-2.5 flex items-center justify-between gap-3">
                        <span className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase sm:text-xs">
                            {loadingLabel}
                        </span>
                        <span
                            aria-hidden="true"
                            className="flex items-baseline text-3xl leading-none font-semibold text-foreground tabular-nums sm:text-4xl lg:text-5xl"
                        >
                            <span ref={valueRef}>000</span>
                            <span className="ml-1 text-base text-muted-foreground sm:text-lg">%</span>
                        </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
                        <div
                            ref={barRef}
                            className="h-full origin-left rounded-full bg-brand will-change-transform"
                            style={{ transform: 'scaleX(0)' }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
