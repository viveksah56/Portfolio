'use client';

import { NumberTicker } from '@/components/animation/number-ticker';
import { cn } from '@/lib/utils';

type CountUpProps = {
    value: number;
    suffix?: string;
    pad?: number;
    delay?: number;
    duration?: number;
    className?: string;
};

export default function CountUp({
    value,
    suffix = '',
    pad = 0,
    delay = 0,
    duration = 1.6,
    className,
}: CountUpProps) {
    const digits = String(Math.abs(Math.trunc(value))).length;
    const leadingZeros = pad > digits ? '0'.repeat(pad - digits) : '';

    return (
        <NumberTicker
            value={value}
            variant="count"
            prefix={leadingZeros}
            suffix={suffix}
            delay={delay / 1000}
            duration={duration}
            className={cn('tabular-nums', className)}
        />
    );
}
