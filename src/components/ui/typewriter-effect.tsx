import type { CSSProperties } from 'react';
import styles from './typewriter-effect.module.css';

export function TypewriterEffect({ text }: { text: string }) {
    return (
        <span>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {Array.from(text.matchAll(/\S+|\s+/gu), ({ 0: part, index }) => (
                    part.trim() ? (
                        <span key={index} className={styles.word}>
                            {Array.from(part, (character, offset) => (
                                <span
                                    key={offset}
                                    className={styles.character}
                                    style={{ '--character-delay': `${100 + (index + offset) * 28}ms` } as CSSProperties}
                                >
                                    {character}
                                </span>
                            ))}
                        </span>
                    ) : part
                ))}
            </span>
        </span>
    );
}
