import type { ContributionLevel, GithubContributionDay } from "./github.types";


export const LEVEL_CLASSES: Record<ContributionLevel, string> = {
    NONE: 'bg-muted',
    FIRST_QUARTILE: 'bg-brand/25',
    SECOND_QUARTILE: 'bg-brand/50',
    THIRD_QUARTILE: 'bg-brand/75',
    FOURTH_QUARTILE: 'bg-brand',
};

export const LEVELS = Object.keys(LEVEL_CLASSES) as ContributionLevel[];

const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });

export function getMonthLabels(weeks: GithubContributionDay[][]) {
    let previousMonth = -1;

    const labels = weeks.map((week) => {
        const date = new Date(`${week[0].date}T00:00:00Z`);
        const month = date.getUTCMonth();
        if (month === previousMonth) return null;
        previousMonth = month;
        return monthFormatter.format(date);
    });

    const secondLabelIndex = labels.findIndex((label, index) => index > 0 && label !== null);
    if (labels[0] && secondLabelIndex > 0 && secondLabelIndex < 3) labels[0] = null;

    return labels;
}

export function getLeadingEmptyDays(week: GithubContributionDay[]) {
    return new Date(`${week[0].date}T00:00:00Z`).getUTCDay();
}

const relativeFormatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
];

export function formatRelativeTime(iso: string, now = Date.now()) {
    const seconds = (new Date(iso).getTime() - now) / 1000;

    for (const [unit, size] of RELATIVE_UNITS) {
        if (Math.abs(seconds) >= size) return relativeFormatter.format(Math.round(seconds / size), unit);
    }

    return 'just now';
}