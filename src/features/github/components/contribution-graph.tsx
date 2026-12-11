import { GithubContributionDay } from "../github.types";
import { getMonthLabels, getLeadingEmptyDays, LEVEL_CLASSES, LEVELS } from "../github.utils";


type ContributionGraphProps = {
    weeks: GithubContributionDay[][];
    total: number;
};

export function ContributionGraph({ weeks, total }: ContributionGraphProps) {
    const labels = getMonthLabels(weeks);
    const leadingEmptyDays = getLeadingEmptyDays(weeks[0]);

    return (
        <div className="space-y-3">
            <div className="overflow-x-auto pb-2">
                <div className="w-max">
                    <div className="mb-2 grid grid-flow-col gap-[3px]" aria-hidden="true">
                        {labels.map((label, index) => (
                            <span key={index} className="relative block h-4 w-3">
                                {label && (
                                    <span className="absolute left-0 text-xs text-muted-foreground">{label}</span>
                                )}
                            </span>
                        ))}
                    </div>
                    <div
                        role="img"
                        aria-label={`${total} contributions in the last year`}
                        className="grid grid-flow-col grid-rows-7 gap-[3px]"
                    >
                        {Array.from({ length: leadingEmptyDays }, (_, index) => (
                            <span key={`empty-${index}`} className="size-3" />
                        ))}
                        {weeks.flat().map((day) => (
                            <span
                                key={day.date}
                                title={`${day.contributionCount} contributions on ${day.date}`}
                                className={`size-3 rounded-[3px] ${LEVEL_CLASSES[day.contributionLevel]}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                <span>Less</span>
                {LEVELS.map((level) => (
                    <span key={level} className={`size-3 rounded-[3px] ${LEVEL_CLASSES[level]}`} />
                ))}
                <span>More</span>
            </div>
        </div>
    );
}