import { afterEach, describe, expect, it, vi } from 'vitest';

import { featuredRepositories, fetchFeaturedRepository } from './featured-repositories.api';

const [project, cafe] = featuredRepositories;
const portfolio = {
    full_name: 'viveksah56/Portfolio',
    private: false,
    language: 'TypeScript',
    pushed_at: '2026-12-12T13:20:00Z',
};

afterEach(() => vi.unstubAllGlobals());

describe('featured GitHub repository metadata', () => {
    it('fetches only the two selected repository paths without credentials', async () => {
        const fetchMock = vi.fn()
            .mockResolvedValueOnce(Response.json(portfolio))
            .mockResolvedValueOnce(Response.json({ ...portfolio, full_name: 'viveksah56/cafe-pos-monorepo' }));
        vi.stubGlobal('fetch', fetchMock);

        await expect(fetchFeaturedRepository(project)).resolves.toEqual({
            language: 'TypeScript', pushedAt: '2026-12-12T13:20:00.000Z',
        });
        await expect(fetchFeaturedRepository(cafe)).resolves.not.toBeNull();
        expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
            'https://api.github.com/repos/viveksah56/Portfolio',
            'https://api.github.com/repos/viveksah56/cafe-pos-monorepo',
        ]);
        expect(fetchMock.mock.calls[0][1].headers).toEqual({ Accept: 'application/vnd.github+json' });
    });

    it.each([
        { ...portfolio, private: true },
        { ...portfolio, full_name: 'someone-else/Portfolio' },
        { ...portfolio, full_name: 'viveksah56/unselected' },
        null,
    ])('omits private, unselected or malformed responses', async (row) => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json(row)));
        await expect(fetchFeaturedRepository(project)).resolves.toBeNull();
    });

    it.each([403, 404, 429, 500])('omits unavailable data on HTTP %s', async (status) => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status })));
        await expect(fetchFeaturedRepository(project)).resolves.toBeNull();
    });

    it('does not invent a push date or language', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({
            ...portfolio, language: null, pushed_at: 'invalid',
        })));
        await expect(fetchFeaturedRepository(project)).resolves.toEqual({ language: null, pushedAt: null });
    });

    it('handles a timed-out request', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('Timed out', 'TimeoutError')));
        await expect(fetchFeaturedRepository(project)).resolves.toBeNull();
    });
});
