import Link from 'next/link';
import PageMain from '@/components/PageMain';
import Icon from '@/components/Icon';
import { asset } from '@/lib/asset';
import { buildJsonLd } from '@/lib/seo';

const destinations = [
    { path: '/complex', id: 'place', image: 'architecture', alt: 'Кольцевой корпус «Дружба» со стороны моря', title: 'Корпус «Дружба»', description: 'История здания 1985 года и его устройство.' },
    { path: '/rooms', id: 'rooms', image: 'room-standard', alt: 'Архивная фотография двухместного номера', title: 'Номера и пляж', description: 'Архив размещения, фотографии и условия, которые стоит уточнить.' },
    { path: '/location', id: 'location', image: 'place', alt: 'Побережье Курпат и склон над морем', title: 'Карта и дорога', description: 'Адрес комплекса, маршрут из Ялты и места поблизости.' },
    { path: '/gallery', id: 'gallery', image: 'atrium', alt: 'Атриум корпуса «Дружба»', title: 'Фотографии', description: 'Побережье, фасады и интерьеры комплекса.' },
];

const facts = [
    { value: '1985', label: 'год открытия корпуса «Дружба»' },
    { value: '3 опоры', label: 'кольцевая конструкция над склоном' },
    { value: '8 км', label: 'до набережной Ялты по шоссе' },
    { value: 'Южный берег', label: 'между Ливадией и Гаспрой' },
];

export default function Page() {
    return (
        <PageMain className="home-page">
            <section className="hero" aria-labelledby="hero-title">
                <div className="hero-media">
                    <picture>
                        <source media="(max-width: 600px)" srcSet={asset('/assets/images/hero-mobile.webp')} />
                        <img src={asset('/assets/images/hero.webp')} alt="Корпус «Дружба» над Чёрным морем" fetchPriority="high" width="2300" height="1725" data-parallax="0.045" />
                    </picture>
                </div>
                <div className="hero-shade" />
                <div className="container hero-content">
                    <p className="hero-location">Большая Ялта, Южный берег Крыма</p>
                    <h1 id="hero-title"><span>Курпаты</span></h1>
                    <p className="home-hero-summary">Корпус «Дружба», архив номеров и маршруты по побережью.</p>
                    <div className="hero-description">
                        <Link className="button button-cream" href="/complex">О комплексе <Icon /></Link>
                        <Link className="home-hero-link" href="/location">Как добраться <Icon /></Link>
                    </div>
                </div>
            </section>
            <section className="home-facts" aria-label="Ключевые факты о комплексе">
                <dl className="container home-facts-grid">
                    {facts.map(item => (
                        <div key={item.label} className="home-fact">
                            <dd>{item.value}</dd>
                            <dt>{item.label}</dt>
                        </div>
                    ))}
                </dl>
            </section>
            <section className="container home-directory" id="experience" aria-labelledby="directory-title">
                <div className="home-directory-heading" data-reveal>
                    <h2 id="directory-title">Комплекс и окрестности</h2>
                    <p>Курпаты находятся между Ялтой и Гаспрой. Кольцевой корпус «Дружба» открыли в 1985 году.</p>
                </div>
                <div className="home-directory-grid">
                    {destinations.map(item => (
                        <Link href={item.path} id={item.id} className="destination-card" key={item.path} data-reveal>
                            <div className="destination-photo"><img src={asset(`/assets/images/${item.image}.webp`)} alt={item.alt} loading="lazy" decoding="async" /></div>
                            <div className="destination-info"><h3 id={item.id === 'place' ? 'architecture' : undefined}>{item.title}</h3><Icon /><p>{item.description}</p></div>
                        </Link>
                    ))}
                </div>
            </section>
            <section className="home-highlight" aria-labelledby="highlight-title">
                <div className="container home-highlight-grid">
                    <div className="home-highlight-media" data-reveal="image">
                        <img src={asset('/assets/images/pool.webp')} alt="Крытый кольцевой бассейн с панорамными окнами в корпусе «Дружба»" width={1000} height={524} loading="lazy" decoding="async" />
                    </div>
                    <div className="home-highlight-copy" data-reveal>
                        <h2 id="highlight-title">Панорамный бассейн и галечный пляж</h2>
                        <p>Внутри кольцевой конструкции расположен крытый бассейн с угловыми витражами, а со стороны склона организован спуск к берегу. Перед поездкой уточните актуальный режим работы и порядок доступа.</p>
                        <div className="home-highlight-actions">
                            <Link className="button button-blue" href="/gallery">Архив фотографий <Icon /></Link>
                            <Link className="text-link" href="/rooms">Номера и пляж <Icon /></Link>
                        </div>
                    </div>
                </div>
            </section>
            <section className="home-links section-dark" id="contact">
                <div className="container home-directory-heading" data-reveal>
                    <div>
                        <h2>Перед поездкой</h2>
                        <p>Проверьте, возможен ли визит, где находится вход и какие условия действуют на ваши даты.</p>
                    </div>
                    <div className="home-article-links">
                        <Link href="/guide/sanatoriy-rabotaet">Работает ли санаторий <Icon /></Link>
                        <Link href="/guide/kak-dobratsya">Как доехать из Ялты <Icon /></Link>
                        <Link href="/contacts">Адрес и контакты <Icon /></Link>
                    </div>
                </div>
            </section>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }} />
        </PageMain>
    );
}
