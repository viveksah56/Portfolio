import type { CSSProperties } from 'react';
import styles from './typewriter-effect.module.css';

export function TypewriterEffect({ text }: { text: string }) {
    const characters = Array.from(text);

    return (
        <span className={styles.typewriter}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {characters.map((character, index) => (
                    <span
                        key={index}
                        className={styles.character}
                        style={{ '--character-delay': `${140 + index * 58}ms` } as CSSProperties}
                    >
                        {character}
                    </span>
                ))}
            </span>
        </span>
    );
}
