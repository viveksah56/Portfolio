import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SplashProvider } from '@/components/splash/splash-provider';
import { QueryProvider } from '@/providers/react-query-providers';
import { ThemeProvider } from '@/theme/theme-provider';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const gaId = GA_ID && /^G-[A-Z0-9]+$/.test(GA_ID) ? GA_ID : null;
const gtmId = GTM_ID && /^GTM-[A-Z0-9]+$/.test(GTM_ID) ? GTM_ID : null;

export function RootProviders({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <>
            <TooltipProvider>
                <ThemeProvider>
                    <QueryProvider>
                        <SplashProvider>{children}</SplashProvider>
                    </QueryProvider>
                </ThemeProvider>
            </TooltipProvider>
            {gaId && <GoogleAnalytics gaId={gaId} />}
            {gtmId && <GoogleTagManager gtmId={gtmId} />}
            <Analytics />
            <SpeedInsights />
        </>
    );
}