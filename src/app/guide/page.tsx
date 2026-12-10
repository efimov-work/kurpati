import PageMain from '@/components/PageMain';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { articlePath, guideGroups, GUIDE_DESCRIPTION, GUIDE_PATH, GUIDE_TITLE } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/metadata';

export const metadata = guideMetadata(GUIDE_PATH, GUIDE_TITLE, GUIDE_DESCRIPTION);

export default function GuidePage() {
    return (
        <PageMain className="container guide-page inner-page">
            <nav className="guide-breadcrumbs" aria-label="Хлебные крошки"><a href={asset('/')}>Главная</a><span aria-current="page">Гид</span></nav>
            <header className="guide-intro">
                <h1>Гид по Курпатам<br /><em>и корпусу «Дружба»</em></h1>
                <p>{GUIDE_DESCRIPTION}</p>
            </header>
            <nav className="guide-topics" aria-label="Темы гида">
                {guideGroups.map(group => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}
            </nav>
            {guideGroups.map(group => (
                <section className="guide-group" id={group.id} key={group.id} aria-labelledby={`heading-${group.id}`}>
                    <h2 id={`heading-${group.id}`}>{group.title}</h2>
                    <div className="guide-grid">
                        {group.articles.map(({ slug, title, description, image }) => (
                            <Link className="guide-card" href={articlePath(slug)} key={slug}>
                                {image && <img src={asset(image.path)} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />}
                                <div className="guide-card-content"><h3>{title}</h3><p>{description}</p></div>
                            </Link>
                        ))}
                    </div>
                </section>
            ))}
        </PageMain>
    );
}
