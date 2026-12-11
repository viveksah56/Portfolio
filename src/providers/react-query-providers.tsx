"use client";

import type { ReactNode } from "react";
import {
    QueryCache,
    MutationCache,
    QueryClient,
    QueryClientProvider,
    defaultShouldDehydrateQuery,
    isServer,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { isAxiosError } from "axios";

const handleError = (error: Error) => {
    if (isServer) return;
    if (isAxiosError(error) && error.response?.status === 401) {
        window.location.assign("/login");
    }
};

const shouldRetry = (failureCount: number, error: Error) => {
    if (isAxiosError(error)) {
        const status = error.response?.status;
        if (status && status >= 400 && status < 500) return false;
    }
    return failureCount < 3;
};

function makeQueryClient() {
    return new QueryClient({
        queryCache: new QueryCache({ onError: handleError }),
        mutationCache: new MutationCache({ onError: handleError }),
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000,
                gcTime: 5 * 60 * 1000,
                retry: shouldRetry,
                retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000),
                refetchOnWindowFocus: false,
            },
            mutations: {
                retry: 0,
            },
            dehydrate: {
                shouldDehydrateQuery: (query) =>
                    defaultShouldDehydrateQuery(query) ||
                    query.state.status === "pending",
                shouldRedactErrors: () => false,
            },
        },
    });
}

let browserQueryClient: QueryClient | undefined;

function getQueryClient() {
    if (isServer) return makeQueryClient();
    browserQueryClient ??= makeQueryClient();
    return browserQueryClient;
}

export function QueryProvider({ children }: { children: ReactNode }) {
    const queryClient = getQueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            {children}
            <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
        </QueryClientProvider>
    );
}