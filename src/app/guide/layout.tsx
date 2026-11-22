import Brand from '@/components/Brand';
import Footer from '@/components/Footer';
import { asset } from '@/lib/asset';
import './guide.css';

export default function GuideLayout({ children }: { children: React.ReactNode }) {
    return (
        <div id="top" className="guide-site">
            <a className="skip-link" href="#guide-main">К содержимому</a>
            <header className="guide-header">
                <div className="container">
                    <Brand href={asset('/')} />
                    <nav aria-label="Основная навигация"><a href={asset('/')}>Главная</a><a href={asset('/guide/')}>Гид</a></nav>
                </div>
            </header>
            {children}
            <Footer />
        </div>
    );
}
