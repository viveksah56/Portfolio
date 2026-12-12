const owner = 'viveksah56';

export const featuredRepositories = [
    { slug: 'Portfolio', title: 'Portfolio' },
    { slug: 'cafe-pos-monorepo', title: 'Cafe POS' },
] as const;

export type FeaturedRepository = (typeof featuredRepositories)[number];

type RepositoryMetadata = {
    language: string | null;
    pushedAt: string | null;
};

export async function fetchFeaturedRepository(
    project: FeaturedRepository,
): Promise<RepositoryMetadata | null> {
    try {
        const response = await fetch(`https://api.github.com/repos/${owner}/${project.slug}`, {
            headers: { Accept: 'application/vnd.github+json' },
            redirect: 'error',
            signal: AbortSignal.timeout(3000),
        });
        if (!response.ok) return null;

        const repo = await response.json();
        if (
            !repo ||
            repo.private !== false ||
            repo.full_name?.toLowerCase() !== `${owner}/${project.slug}`.toLowerCase()
        ) return null;

        const pushedAt = typeof repo.pushed_at === 'string' && Number.isFinite(Date.parse(repo.pushed_at))
            ? new Date(repo.pushed_at).toISOString()
            : null;

        return {
            language: typeof repo.language === 'string' ? repo.language : null,
            pushedAt,
        };
    } catch {
        return null;
    }
}
