import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { linkedinProfile } from '../config/linkedin-profile';

export function LinkedInProfileCard({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
    const Heading = headingLevel === 2 ? 'h2' : 'h3';

    return (
        <Card className="h-full rounded-2xl border border-border bg-card py-0 ring-0">
            <CardContent className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                    <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#0a66c2]/30 bg-[#0a66c2]">
                        <Image src="/brand/profile/linkedin.svg" alt="" width={22} height={22} className="invert" unoptimized />
                    </div>
                    <div>
                        <Heading className="text-xl font-semibold tracking-tight">LinkedIn</Heading>
                        <p className="mt-1 text-sm text-muted-foreground">{linkedinProfile.name}</p>
                    </div>
                </div>
                <p className="text-sm leading-relaxed text-foreground sm:text-base">{linkedinProfile.headline}</p>
                <ul className="divide-y divide-border rounded-xl border border-border bg-background/65 text-sm text-muted-foreground">
                    <li className="flex items-center gap-3 px-3.5 py-3">
                        <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
                        {linkedinProfile.location}
                    </li>
                    <li className="flex items-center gap-3 px-3.5 py-3">
                        <GraduationCap className="size-4 shrink-0 text-brand" aria-hidden="true" />
                        {linkedinProfile.university}
                    </li>
                </ul>
                <div className="mt-auto border-t border-border pt-3">
                    <a
                        href={linkedinProfile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                        View LinkedIn profile
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                </div>
            </CardContent>
        </Card>
    );
}
