import Link from 'next/link';
import { primaryNavigation } from '@/lib/navigation';
import Brand from './Brand';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-main">
                <Brand />
                <address>Курпаты, Алупкинское шоссе, 12</address>
                <nav className="footer-nav" aria-label="Разделы сайта">
                    {primaryNavigation.map(({ path, label }) => <Link key={path} href={path}>{label}</Link>)}
                </nav>
            </div>
            <div className="container footer-bottom">
                <p>© {new Date().getFullYear()} Курпаты</p>
                <Link href="/site-map">Карта сайта</Link>
                <Link href="/privacy">Персональные данные</Link>
                <Link href="/materials">Источники и фотографии</Link>
            </div>
        </footer>
    );
}
