import type { Metadata } from 'next';
import { absolute, SITE_NAME } from '@/lib/seo';
import { guideUrl, GUIDE_PATH, type GuideImage } from './index';

export function guideMetadata(path: string, title: string, description: string, image?: GuideImage, type: 'website' | 'article' = path === GUIDE_PATH ? 'website' : 'article'): Metadata {
    const url = guideUrl(path);
    const socialImage = image
        ? { url: absolute(image.path), alt: image.alt, width: image.width, height: image.height }
        : { url: absolute('/assets/images/og.webp'), alt: 'Корпус «Дружба» над Чёрным морем', width: 1200, height: 630 };
    return {
        title,
        description,
        keywords: null,
        alternates: { canonical: url },
        openGraph: { type, locale: 'ru_RU', siteName: SITE_NAME, url, title, description, images: [socialImage] },
        twitter: { card: 'summary_large_image', title, description, images: [socialImage] }
    };
}

export const sectionMetadata = (path: string, title: string, description: string) => guideMetadata(path, title, description, undefined, 'website');
