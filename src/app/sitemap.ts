import type { MetadataRoute } from 'next';
import { articlePath, guideArticles, guideUrl, GUIDE_PATH } from '@/lib/guide';
import { sections } from '@/lib/navigation';
import { absolute, siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: `${siteUrl()}/`, changeFrequency: 'monthly', priority: 1, images: [absolute('/assets/images/hero.webp'), absolute('/assets/images/architecture.webp')] },
        ...sections.map(({ path }) => ({ url: guideUrl(path) })),
        { url: guideUrl('/site-map') },
        { url: guideUrl(GUIDE_PATH) },
        ...guideArticles.map(({ slug, image }) => ({ url: guideUrl(articlePath(slug)), images: image ? [absolute(image.path)] : undefined }))
    ];
}
