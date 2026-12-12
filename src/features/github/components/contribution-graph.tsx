'use client';

import { useRef, type CSSProperties } from 'react';
import { useInView } from 'motion/react';
import type { GithubContributionDay } from '../github.types';
import { getMonthLabels, getLeadingEmptyDays, LEVEL_CLASSES, LEVELS } from '../github.utils';
import styles from './contribution-graph.module.css';

type ContributionGraphProps = {
    weeks: GithubContributionDay[][];
    total: number;
};

export function ContributionGraph({ weeks, total }: ContributionGraphProps) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const revealed = useInView(viewportRef, { once: true, amount: 0.3 });
    const calendarWeeks = weeks.filter((week) => week.length > 0);

    if (calendarWeeks.length === 0) {
        return <p className="text-sm text-muted-foreground">No contribution dates are available.</p>;
    }

    const labels = getMonthLabels(calendarWeeks);
    const leadingEmptyDays = getLeadingEmptyDays(calendarWeeks[0]);

    return (
        <div className="space-y-3">
            <div
                ref={viewportRef}
                role="region"
                aria-label="Scrollable contribution calendar"
                tabIndex={0}
                className="overflow-x-auto overscroll-x-contain rounded-sm pb-2 [direction:rtl] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
                <div dir="ltr" className="min-w-[605px] space-y-2">
                    <div
                        className={styles.calendar}
                        style={{ '--week-count': calendarWeeks.length } as CSSProperties}
                        aria-hidden="true"
                    >
                        {labels.map((label, index) => (
                            <span key={calendarWeeks[index][0].date} className="relative block h-4">
                                {label ? (
                                    <span className={`absolute font-mono text-xs text-muted-foreground ${index >= calendarWeeks.length - 2 ? 'right-0' : 'left-0'}`}>
                                        {label}
                                    </span>
                                ) : null}
                            </span>
                        ))}
                    </div>
                    <div
                        role="img"
                        aria-label={`${total} contributions in the last year`}
                        className={styles.calendar}
                        data-revealed={revealed}
                        style={{ '--week-count': calendarWeeks.length } as CSSProperties}
                    >
                        {calendarWeeks.map((week, index) => (
                            <div
                                key={week[0].date}
                                className={styles.week}
                                style={{
                                    '--week-delay': `${index * 9}ms`,
                                    '--recent-week-delay': `${(calendarWeeks.length - 1 - index) * 9}ms`,
                                } as CSSProperties}
                            >
                                {week.map((day, dayIndex) => (
                                    <span
                                        key={day.date}
                                        title={`${day.contributionCount} contributions on ${day.date}`}
                                        className={`${styles.day} ${LEVEL_CLASSES[day.contributionLevel]}`}
                                        style={index === 0 ? { gridRowStart: leadingEmptyDays + dayIndex + 1 } : undefined}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span className="md:hidden">Swipe to see earlier weeks</span>
                <span className="hidden md:inline">Each cell is one day</span>
                <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    {LEVELS.map((level) => (
                        <span key={level} className={`size-2.5 rounded-xs ${LEVEL_CLASSES[level]}`} aria-hidden="true" />
                    ))}
                    <span>More</span>
                </div>
            </div>
        </div>
    );
}
