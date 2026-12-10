import Link from 'next/link';
import ArticleLinks from '@/components/ArticleLinks';
import PageMain from '@/components/PageMain';
import { guideGroups } from '@/lib/guide';
import { sectionMetadata } from '@/lib/guide/metadata';
import { primaryNavigation } from '@/lib/navigation';

export const metadata = sectionMetadata('/site-map', 'Карта сайта', 'Разделы сайта Курпат и все статьи гида по темам.');

export default function SiteMapPage() {
    return (
        <PageMain className="inner-page container">
            <div className="editorial-intro">
                <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><span aria-current="page">Карта сайта</span></nav>
                <h1>Карта сайта</h1>
            </div>
            <div className="site-map-grid">
                <section>
                    <h2>Разделы</h2>
                    <ul className="editorial-links">
                        {primaryNavigation.map(({ path, label }) => <li key={path}><Link href={path}>{label}</Link></li>)}
                        <li><Link href="/materials">Источники и фотографии</Link></li>
                        <li><Link href="/privacy">Персональные данные</Link></li>
                    </ul>
                </section>
                {guideGroups.map(({ id, title, articles }) => <section key={id}><h2>{title}</h2><ArticleLinks slugs={articles.map(({ slug }) => slug)} /></section>)}
            </div>
        </PageMain>
    );
}
