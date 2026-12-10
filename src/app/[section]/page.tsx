import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleLinks from '@/components/ArticleLinks';
import Gallery from '@/components/Gallery';
import Icon from '@/components/Icon';
import LocationMap from '@/components/LocationMap';
import PageMain from '@/components/PageMain';
import { asset } from '@/lib/asset';
import { CONTACT_PHONE, FAQ, LEADS_ENABLED, ROOMS } from '@/lib/content';
import { sectionMetadata } from '@/lib/guide/metadata';
import { guideSources } from '@/lib/guide/sources';
import { sections } from '@/lib/navigation';

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return sections.map(({ path }) => ({ section: path.slice(1) }));
}

async function getSection(params: Props['params']) {
    const { section } = await params;
    const entry = sections.find(item => item.path === `/${section}`);
    if (!entry) notFound();
    return entry;
}

export async function generateMetadata({ params }: Props) {
    const { path, title, description } = await getSection(params);
    return sectionMetadata(path, title, description);
}

function Complex() {
    return <>
        <section className="container editorial-pair" aria-labelledby="complex-history">
            <figure className="editorial-image" data-reveal="image">
                <img src={asset('/assets/images/architecture.webp')} alt="Круглый корпус «Дружба» на склоне над Чёрным морем" width={1600} height={900} />
                <figcaption>Корпус «Дружба» со стороны моря. Архивная фотография.</figcaption>
            </figure>
            <div className="editorial-copy" data-reveal>
                <h2 id="complex-history">Корпус 1985 года</h2>
                <p>Кольцевое здание стоит на трёх опорах. Переход с верхней части склона ведёт к уровню входа. В центре корпуса находится многоуровневый атриум.</p>
                <p>Над проектом работали архитекторы Игорь Василевский и Юрий Стефанчук и инженер Нодар Канчели. Ведомственная карточка относит «Дружбу» к объектам культурного наследия.</p>
                <ArticleLinks slugs={['istoriya-druzhby', 'krugloe-zdanie', 'atrium-i-perehod']} />
            </div>
        </section>
        <section className="container editorial-split" aria-labelledby="access-title" data-reveal>
            <div><h2 id="access-title">Посещение</h2><p>Проверьте возможность доступа на территорию и в здание перед поездкой. Точка корпуса на карте показывает его расположение на склоне.</p></div>
            <ArticleLinks slugs={['mozhno-li-posetit', 'sanatoriy-rabotaet', 'kurpaty-ili-druzhba']} />
        </section>
    </>;
}

function Rooms() {
    return <>
        <section className="container room-archive" aria-labelledby="rooms-title">
            <h2 id="rooms-title">Архивные категории</h2>
            <div className="room-grid">
                {ROOMS.map(room => (
                    <article className="room-card" key={room.title} data-reveal>
                        <div className="room-photo"><img src={asset(`/assets/images/${room.image}.webp`)} alt={`Архивный интерьер: ${room.title}`} loading="lazy" decoding="async" /></div>
                        <div className="room-info"><div><h3>{room.title}</h3><p>{room.text}</p></div></div>
                    </article>
                ))}
            </div>
            <p className="section-notice">Состояние номеров, правила размещения и перечень услуг на нужные даты уточняйте у принимающей стороны.</p>
        </section>
        <section className="container editorial-split" aria-labelledby="beach-title" data-reveal>
            <div><h2 id="beach-title">Пляж и услуги</h2><p>В архиве комплекса описаны галечный пляж, спуск к берегу и бассейн. Перед поездкой проверьте доступ на пляж, состояние спуска и тарифы.</p><button className="button button-blue" data-request="Вопрос о номерах, пляже и услугах">Перезвоните мне <Icon /></button></div>
            <ArticleLinks slugs={['nomera-kurpaty', 'plyazh', 'basseyn', 'tseny-i-putevki']} />
        </section>
    </>;
}

function Location() {
    return <>
        <section className="container location-route" aria-labelledby="address-title">
            <div className="editorial-split" data-reveal>
                <div><h2 id="address-title">Адрес и точка на карте</h2><address>Курпаты, Алупкинское шоссе, 12</address><p>На карте отмечен корпус «Дружба». Если визит согласован, попросите прислать точку входа и места высадки.</p><a className="text-link" href="https://yandex.ru/maps/?pt=34.133665,44.445482&z=15&l=map">Открыть в Яндекс Картах <Icon /></a></div>
                <ArticleLinks slugs={['kak-dobratsya', 'kurpaty-yalta', 'kurpaty-livadiyskiy-dvorets', 'kurpaty-lastochkino-gnezdo']} />
            </div>
            <LocationMap />
        </section>
    </>;
}

function Contacts() {
    return <>
        <section className="container editorial-split" aria-labelledby="callback-title">
            <div>
                <h2 id="callback-title">Обратный звонок</h2>
                <p>Уточните доступ на территорию, состояние номеров и возможность размещения на интересующие даты.</p>
                <button className="button button-blue" data-request="Вопрос о посещении и размещении">Перезвоните мне <Icon /></button>
                {!LEADS_ENABLED && <p className="section-notice">Отправка заявок пока не подключена.</p>}
                {CONTACT_PHONE && <p><a className="text-link" href={`tel:${CONTACT_PHONE.replace(/[^\d+]/g, '')}`}>{CONTACT_PHONE}</a></p>}
            </div>
            <div><h2>Адрес комплекса</h2><address>Курпаты, Алупкинское шоссе, 12</address><Link className="text-link" href="/location">Карта и дорога <Icon /></Link><p><a className="text-link" href={guideSources.estate.url}>Ведомственная карточка <Icon /></a></p><ArticleLinks slugs={['sanatoriy-rabotaet', 'zayavka-kurpaty']} /></div>
        </section>
        <section className="container contacts-faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Частые вопросы</h2>
            <div className="faq-list">{FAQ.map(({ question, answer }) => <details key={question}><summary>{question}<Icon name="plus" /></summary><div className="faq-answer"><p>{answer}</p></div></details>)}</div>
        </section>
    </>;
}

const contents = { '/complex': Complex, '/rooms': Rooms, '/gallery': Gallery, '/location': Location, '/contacts': Contacts };

export default async function SectionPage({ params }: Props) {
    const entry = await getSection(params);
    const Content = contents[entry.path];
    return (
        <PageMain className="inner-page">
            <div className="container editorial-intro">
                <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><span aria-current="page">{entry.label}</span></nav>
                <h1>{entry.title}</h1>
                <p>{entry.description}</p>
            </div>
            <Content />
        </PageMain>
    );
}
