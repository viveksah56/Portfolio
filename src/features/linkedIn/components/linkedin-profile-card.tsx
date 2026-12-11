import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { linkedinProfile } from '../config/linkedin-profile';

export function LinkedInProfileCard({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
    const Heading = headingLevel === 2 ? 'h2' : 'h3';

    return (
        <Card className="rounded-2xl border border-border bg-card py-0 ring-0">
            <CardContent className="p-5 sm:p-7">
                <div className="flex items-center gap-3">
                    <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#0a66c2]">
                        <Image src="/brand/profile/linkedin.svg" alt="" width={22} height={22} className="invert" unoptimized />
                    </div>
                    <div>
                        <Heading className="text-xl font-semibold tracking-tight">LinkedIn</Heading>
                        <p className="mt-1 text-sm text-muted-foreground">{linkedinProfile.name}</p>
                    </div>
                </div>
                <p className="mt-6 font-medium text-foreground">{linkedinProfile.headline}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                        <MapPin className="size-4 shrink-0" aria-hidden="true" />
                        {linkedinProfile.location}
                    </li>
                    <li className="flex items-center gap-2">
                        <GraduationCap className="size-4 shrink-0" aria-hidden="true" />
                        {linkedinProfile.university}
                    </li>
                </ul>
                <a
                    href={linkedinProfile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                    View LinkedIn profile
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>
            </CardContent>
        </Card>
    );
}
