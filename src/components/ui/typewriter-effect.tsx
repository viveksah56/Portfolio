'use client';

import { useInView } from 'motion/react';
import { useRef, type CSSProperties } from 'react';
import styles from './typewriter-effect.module.css';

type Word = { text: string; className?: string };

const typingIntervalMs = 65;

export function TypewriterEffectSmooth({
    words,
    className,
    initialDelayMs = 80,
}: {
    words: readonly Word[];
    className?: string;
    initialDelayMs?: number;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.3, margin: '0px 0px -32px 0px' });

    return (
        <span ref={ref} className={className} data-typewriter={inView ? 'playing' : 'idle'}>
            {words.flatMap(({ text, className: wordClassName }, groupIndex) => {
                const groupOffset = words.slice(0, groupIndex).reduce((length, word) => length + word.text.length + 1, 0);
                const tokens = Array.from(text.matchAll(/\S+|\s+/gu), ({ 0: part, index }) => {
                    if (!part.trim()) return part;

                    return (
                        <span
                            key={groupOffset + index}
                            className={wordClassName ? `${styles.word} ${wordClassName}` : styles.word}
                            style={{
                                '--word-delay': `${initialDelayMs + (groupOffset + index) * typingIntervalMs}ms`,
                                '--word-duration': `${part.length * typingIntervalMs}ms`,
                            } as CSSProperties}
                        >
                            {part}
                        </span>
                    );
                });

                return groupIndex ? [' ', ...tokens] : tokens;
            })}
        </span>
    );
}

export function TypewriterEffect({ text, ...options }: {
    text: string;
    className?: string;
    initialDelayMs?: number;
}) {
    return <TypewriterEffectSmooth words={[{ text }]} {...options} />;
}
