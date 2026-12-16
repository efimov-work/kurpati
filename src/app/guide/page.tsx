import GuideDirectory from '@/components/GuideDirectory';
import PageMain from '@/components/PageMain';
import { asset } from '@/lib/asset';
import { guideGroups, GUIDE_DESCRIPTION, GUIDE_PATH, GUIDE_TITLE } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/metadata';

export const metadata = guideMetadata(GUIDE_PATH, GUIDE_TITLE, GUIDE_DESCRIPTION);

export default function GuidePage() {
    return (
        <PageMain className="container guide-page inner-page">
            <nav className="guide-breadcrumbs" aria-label="Хлебные крошки"><a href={asset('/')}>Главная</a><span aria-current="page">Гид</span></nav>
            <header className="guide-intro">
                <h1>Гид по Курпатам<br /><em>и корпусу «Дружба»</em></h1>
                <p>{GUIDE_DESCRIPTION}</p>
            </header>
            <GuideDirectory groups={guideGroups} />
        </PageMain>
    );
}
