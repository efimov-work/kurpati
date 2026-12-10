import { absolute } from '@/lib/seo';
import { guideGroups } from './articles';
import type { guideSources } from './sources';

export type GuideImage = {
    path: string;
    alt: string;
    width: number;
    height: number;
    author: string;
    source: string;
    license: string;
    licenseUrl: string;
    year: string;
};

export type GuideArticle = {
    slug: string;
    title: string;
    description: string;
    sections: { title: string; text: string }[];
    sources: (keyof typeof guideSources)[];
    related: string[];
    image?: GuideImage;
    checklist?: { title: string; points: string[] };
};

export type GuideGroup = {
    id: string;
    title: string;
    articles: GuideArticle[];
};

export const GUIDE_PATH = '/guide';
export const GUIDE_TITLE = 'Гид по Курпатам и корпусу «Дружба»';
export const GUIDE_DESCRIPTION = 'История и архитектура «Дружбы», архив номеров и пляжа, маршруты к Ялте и соседним достопримечательностям.';

export { guideGroups };
export const guideArticles = guideGroups.flatMap(group => group.articles);
export const articlePath = (slug: string) => `${GUIDE_PATH}/${slug}`;
export const guideUrl = (path: string) => absolute(process.env.STATIC_EXPORT === '1' ? `${path}/` : path);

export function findGuideEntry(slug: string) {
    for (const group of guideGroups) {
        const article = group.articles.find(item => item.slug === slug);
        if (article) return { group, article };
    }
}
