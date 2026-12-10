import { ImageResponse } from 'next/og';
import { siteConfig } from '@/content/site';
import { caseStudies, getCaseStudy } from '@/lib/case-studies';

export const size = {
    width: 1200,
    height: 630,
};

export const contentType = 'image/png';

export function generateStaticParams() {
    return caseStudies.map((study) => ({ slug: study.slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const study = getCaseStudy(slug);

    const title = study?.name ?? siteConfig.name;
    const category = study?.category ?? 'Case Study';
    const tagline = study?.tagline ?? siteConfig.description;
    const scope = study?.scope.slice(0, 5) ?? ['React', 'Next.js', 'TypeScript'];

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '64px 72px',
                    background: '#09090b',
                    color: '#fafafa',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    position: 'relative',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            fontSize: 20,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            color: '#3291ff',
                            fontWeight: 600,
                        }}
                    >
                        <span>{category}</span>
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            padding: '8px 18px',
                            borderRadius: 9999,
                            border: '1px solid #27272a',
                            background: '#18181b',
                            fontSize: 18,
                            color: '#a1a1aa',
                        }}
                    >
                        Case Study
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div
                        style={{
                            fontSize: 72,
                            fontWeight: 700,
                            letterSpacing: '-0.04em',
                            lineHeight: 1.05,
                            color: '#fafafa',
                        }}
                    >
                        {title}
                    </div>
                    <div
                        style={{
                            fontSize: 28,
                            lineHeight: 1.35,
                            color: '#a1a1aa',
                            maxWidth: '920px',
                        }}
                    >
                        {tagline}
                    </div>
                </div>

                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        borderTop: '1px solid #27272a',
                        paddingTop: '28px',
                    }}
                >
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        {scope.map((tech) => (
                            <div
                                key={tech}
                                style={{
                                    display: 'flex',
                                    padding: '8px 16px',
                                    borderRadius: 9999,
                                    border: '1px solid #27272a',
                                    background: '#18181b',
                                    fontSize: 18,
                                    color: '#e4e4e7',
                                }}
                            >
                                {tech}
                            </div>
                        ))}
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            fontSize: 22,
                            fontWeight: 600,
                            color: '#fafafa',
                        }}
                    >
                        {siteConfig.name}
                    </div>
                </div>
            </div>
        ),
        size,
    );
}
