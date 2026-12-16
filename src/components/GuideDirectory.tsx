'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { asset } from '@/lib/asset';
import { articlePath, type GuideGroup } from '@/lib/guide';

const FALLBACK_THUMBS: Record<string, readonly string[]> = {
    complex: [
        '/assets/guide/kurpaty-kompleks.webp',
        '/assets/images/architecture.webp',
        '/assets/images/overhead.webp',
        '/assets/images/hero.webp',
    ],
    architecture: [
        '/assets/guide/krugloe-zdanie.webp',
        '/assets/guide/atrium-i-perehod.webp',
        '/assets/images/atrium.webp',
        '/assets/images/entrance.webp',
        '/assets/images/detail.webp',
    ],
    rooms: [
        '/assets/guide/plyazh.webp',
        '/assets/images/pool.webp',
        '/assets/images/room-standard.webp',
        '/assets/images/room-suite.webp',
        '/assets/guide/vid-na-more.webp',
    ],
    surroundings: [
        '/assets/guide/kurpaty-yalta.webp',
        '/assets/images/place.webp',
        '/assets/images/coast.webp',
        '/assets/images/sea.webp',
        '/assets/images/panorama.webp',
    ],
    visit: [
        '/assets/guide/foto-kurpat.webp',
        '/assets/images/contact.webp',
        '/assets/images/entrance.webp',
        '/assets/images/architecture.webp',
    ],
};

function pluralArticles(n: number): string {
    const h = n % 100;
    const m = n % 10;
    if (h > 10 && h < 20) return `${n}\u00A0статей`;
    if (m === 1) return `${n}\u00A0статья`;
    if (m > 1 && m < 5) return `${n}\u00A0статьи`;
    return `${n}\u00A0статей`;
}

export default function GuideDirectory({ groups }: { groups: GuideGroup[] }) {
    const [query, setQuery] = useState('');
    const [topic, setTopic] = useState<string>('all');

    const visibleGroups = useMemo(() => {
        const needle = query.trim().toLowerCase().replace(/ё/g, 'е');
        return groups
            .filter(group => topic === 'all' || group.id === topic)
            .map(group => {
                const pool = FALLBACK_THUMBS[group.id] || FALLBACK_THUMBS.complex;
                const items = group.articles
                    .map((article, index) => ({
                        article,
                        thumb: article.image?.path || pool[index % pool.length],
                        thumbW: article.image?.width || 1280,
                        thumbH: article.image?.height || 853,
                    }))
                    .filter(({ article }) => {
                        if (!needle) return true;
                        const haystack = `${group.title} ${article.title} ${article.description}`.toLowerCase().replace(/ё/g, 'е');
                        return haystack.includes(needle);
                    });
                return { ...group, items };
            })
            .filter(group => group.items.length > 0);
    }, [groups, query, topic]);

    const total = visibleGroups.reduce((acc, g) => acc + g.items.length, 0);

    return (
        <>
            <div className="guide-controls">
                <div className="guide-search-row">
                    <label className="guide-search-wrap">
                        <span className="guide-search-label">Поиск по гиду</span>
                        <input
                            type="search"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            placeholder="Например: пляж, Дружба, Ливадия, маршрут…"
                            aria-label="Поиск по гиду"
                        />
                    </label>
                    <span className="guide-count" aria-live="polite">{pluralArticles(total)}</span>
                </div>

                <nav className="guide-topics" aria-label="Темы гида">
                    <button
                        type="button"
                        aria-pressed={topic === 'all'}
                        onClick={() => setTopic('all')}
                    >
                        Все темы
                    </button>
                    {groups.map(group => (
                        <button
                            key={group.id}
                            type="button"
                            aria-pressed={topic === group.id}
                            onClick={() => setTopic(group.id)}
                        >
                            {group.title}
                        </button>
                    ))}
                </nav>
            </div>

            {visibleGroups.length === 0 ? (
                <div className="guide-empty">
                    <p>По запросу «{query}» ничего не найдено.</p>
                    <button type="button" className="button button-blue" onClick={() => { setQuery(''); setTopic('all'); }}>
                        Сбросить фильтры
                    </button>
                </div>
            ) : (
                visibleGroups.map(group => (
                    <section className="guide-group" id={group.id} key={group.id} aria-labelledby={`heading-${group.id}`}>
                        <h2 id={`heading-${group.id}`}>{group.title}</h2>
                        <div className="guide-grid">
                            {group.items.map(({ article, thumb, thumbW, thumbH }) => (
                                <Link className="guide-card" href={articlePath(article.slug)} key={article.slug}>
                                    <img
                                        src={asset(thumb)}
                                        alt=""
                                        width={thumbW}
                                        height={thumbH}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <div className="guide-card-content">
                                        <h3>{article.title}</h3>
                                        <p>{article.description}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                ))
            )}
        </>
    );
}
