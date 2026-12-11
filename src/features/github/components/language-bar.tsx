'use client';

import { CodeXml } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { GithubLanguage } from '../github.types';

const languageIcons: Readonly<Record<string, string>> = {
    TypeScript: '/brand/profile/typescript.svg',
    Java: '/brand/profile/java.svg',
    HTML: '/brand/profile/html5.svg',
};

export function LanguageBar({ languages }: { languages: GithubLanguage[] }) {
    const reduceMotion = useReducedMotion();

    if (languages.length === 0) return null;

    return (
        <ul className="space-y-3">
            {languages.map((language, index) => {
                const icon = languageIcons[language.name];
                const delay = Math.min(index, 5) * 0.06;
                const color = language.color ?? 'var(--brand)';

                return (
                    <motion.li
                        key={language.name}
                        initial={reduceMotion ? false : { opacity: 0.75, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: reduceMotion ? 0 : 0.32, delay: reduceMotion ? 0 : delay, ease: 'easeOut' }}
                    >
                        <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                            <span className="inline-flex min-w-0 items-center gap-2 font-medium">
                                {icon ? (
                                    <span
                                        aria-hidden="true"
                                        className="size-4 shrink-0 bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
                                        style={{ maskImage: `url(${icon})` }}
                                    />
                                ) : <CodeXml className="size-4 shrink-0" aria-hidden="true" />}
                                {language.name}
                            </span>
                            <span className="tabular-nums text-muted-foreground">{language.percent}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                            <motion.div
                                className="h-full origin-left rounded-full"
                                initial={reduceMotion ? false : { scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true, amount: 0.8 }}
                                transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
                                style={{ width: `${language.percent}%`, backgroundColor: color }}
                            />
                        </div>
                    </motion.li>
                );
            })}
        </ul>
    );
}
