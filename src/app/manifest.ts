import type { MetadataRoute } from 'next';
import { siteConfig } from '@/content/site';
import { seoData } from '@/lib/seo';
import { DEFAULT_THEME, THEME_COLORS } from '@/lib/themes';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: `${siteConfig.name} | ${siteConfig.role}`,
        short_name: siteConfig.name,
        description: seoData.description,
        start_url: '/',
        display: 'standalone',
        background_color: THEME_COLORS[DEFAULT_THEME],
        theme_color: THEME_COLORS[DEFAULT_THEME],
        icons: [
            { src: '/brand/bibek-sah-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/brand/bibek-sah-512.png', sizes: '512x512', type: 'image/png' },
            { src: '/brand/bibek-sah-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
    };
}
