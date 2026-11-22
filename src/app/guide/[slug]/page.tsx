import Link from 'next/link';
import { notFound } from 'next/navigation';
import { asset } from '@/lib/asset';
import { articlePath, findGuideEntry, guideArticles, guideUrl, GUIDE_PATH, GUIDE_TITLE } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/metadata';
import { guideSources } from '@/lib/guide/sources';
import { absolute, SITE_NAME, siteUrl } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
    return guideArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const entry = findGuideEntry(slug);
    if (!entry) notFound();
    const { article } = entry;
    return guideMetadata(articlePath(slug), article.title, article.description, article.image);
}

export default async function GuideArticlePage({ params }: Props) {
    const { slug } = await params;
    const entry = findGuideEntry(slug);
    if (!entry) notFound();
    const { article, group } = entry;
    const { image } = article;
    const url = guideUrl(articlePath(slug));
    const trail = [
        { name: 'Главная', item: `${siteUrl()}/` },
        { name: GUIDE_TITLE, item: guideUrl(GUIDE_PATH) },
        { name: article.title, item: url }
    ];
    const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
            { '@type': 'BreadcrumbList', itemListElement: trail.map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })) },
            { '@type': 'Article', mainEntityOfPage: url, headline: article.title, description: article.description, inLanguage: 'ru-RU', publisher: { '@type': 'Organization', name: SITE_NAME, url: `${siteUrl()}/` }, image: image ? absolute(image.path) : undefined }
        ]
    };

    return (
        <main className="container guide-page" id="guide-main">
            <nav className="guide-breadcrumbs" aria-label="Хлебные крошки"><a href={asset('/')}>Главная</a><Link href={GUIDE_PATH}>Гид</Link><span aria-current="page">{article.title}</span></nav>
            <article className="guide-article">
                <header className="guide-intro">
                    <Link className="guide-category" href={`${GUIDE_PATH}#${group.id}`}>{group.title}</Link>
                    <h1>{article.title}</h1>
                    <p>{article.description}</p>
                </header>
                {image && (
                    <figure className="guide-figure">
                        <img src={asset(image.path)} alt={image.alt} width={image.width} height={image.height} fetchPriority="high" />
                        <figcaption>Архивный снимок{image.year ? `, ${image.year} год` : ''}. <a href={image.source}>{image.author}, источник</a>. <a href={image.licenseUrl}>{image.license}</a>. Размер адаптирован для сайта.</figcaption>
                    </figure>
                )}
                <div className="guide-copy">
                    {article.sections.map(({ title, text }) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
                    <section className="guide-sources" aria-labelledby="guide-sources-title">
                        <h2 id="guide-sources-title">Источники</h2>
                        <ul>{article.sources.map(id => <li key={id}><a href={guideSources[id].url}>{guideSources[id].name}</a></li>)}</ul>
                    </section>
                </div>
            </article>
            <aside className="guide-related" aria-labelledby="guide-related-title">
                <h2 id="guide-related-title">Читайте также</h2>
                <ul>{article.related.map(item => <li key={item}><Link href={articlePath(item)}>{findGuideEntry(item)?.article.title}</Link></li>)}</ul>
            </aside>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        </main>
    );
}
