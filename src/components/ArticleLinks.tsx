import Link from 'next/link';
import Icon from './Icon';
import { articlePath, findGuideEntry } from '@/lib/guide';

export default function ArticleLinks({ slugs }: { slugs: readonly string[] }) {
    return (
        <ul className="editorial-links">
            {slugs.map(slug => {
                const article = findGuideEntry(slug)?.article;
                return article ? <li key={slug}><Link href={articlePath(slug)}>{article.title}<Icon /></Link></li> : null;
            })}
        </ul>
    );
}
