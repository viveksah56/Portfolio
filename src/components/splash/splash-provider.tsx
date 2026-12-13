'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    useSyncExternalStore,
    type ReactNode,
} from 'react';
import { MotionConfig } from 'motion/react';
import { SplashScreen } from '@/components/splash/splash-screen';

type SplashContextValue = {
    replay: () => void;
    isVisible: boolean;
};

type Mode = 'auto' | 'replay' | 'done';

const SplashContext = createContext<SplashContextValue | null>(null);

function subscribe(callback: () => void) {
    if (typeof window === 'undefined') return () => {};
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
}

function getSkipSnapshot() {
    return typeof window !== 'undefined'
        ? document.documentElement.dataset.splash === 'seen' ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;
}

function getServerSkip() {
    return false;
}

export function SplashProvider({ children }: { children: ReactNode }) {
    const reduced = useSyncExternalStore(subscribe, getSkipSnapshot, getServerSkip);
    const [mode, setMode] = useState<Mode>('auto');
    const [run, setRun] = useState(0);

    useEffect(() => {
        const { dataset } = document.documentElement;
        const fragment = dataset.initialFragment;
        if (!fragment) return;

        const frame = requestAnimationFrame(() => {
            if (fragment === window.location.hash) {
                try {
                    const id = decodeURIComponent(fragment.slice(1));
                    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
                } catch {
                    // The browser handles malformed fragments.
                }
            }
            delete dataset.initialFragment;
        });

        return () => cancelAnimationFrame(frame);
    }, []);

    const handleDone = useCallback(() => {
        document.documentElement.dataset.splash = 'seen';
        setMode('done');
    }, []);

    const replay = useCallback(() => {
        delete document.documentElement.dataset.splash;
        setRun((value) => value + 1);
        setMode('replay');
    }, []);

    const visible = mode === 'replay' || (mode === 'auto' && !reduced);
    const value = useMemo(() => ({ replay, isVisible: visible }), [replay, visible]);

    return (
        <MotionConfig reducedMotion="user">
            <SplashContext.Provider value={value}>
                {children}
                {visible && <SplashScreen key={run} onDone={handleDone} />}
            </SplashContext.Provider>
        </MotionConfig>
    );
}

export function useSplash() {
    const context = useContext(SplashContext);
    if (!context) throw new Error('useSplash must be used within SplashProvider');
    return context;
}
