import { queryOptions, useQuery } from '@tanstack/react-query';
import { githubService } from '../service/github.service';


export const githubKeys = {
    all: ['github'] as const,
    profile: () => [...githubKeys.all, 'profile'] as const,
};

export const githubProfileQueryOptions = () =>
    queryOptions({
        queryKey: githubKeys.profile(),
        queryFn: ({ signal }) => githubService.getProfile(signal),
        staleTime: 30 * 1000,
        refetchInterval: 60 * 1000,
        refetchIntervalInBackground: false,
    });

export function useGithubProfile() {
    return useQuery(githubProfileQueryOptions());
}