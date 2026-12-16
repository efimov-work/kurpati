'use client';

import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import { GALLERY } from '@/lib/content';
import Icon from './Icon';

export default function Gallery() {
    const track = useRef<HTMLDivElement>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const opener = useRef<HTMLButtonElement | null>(null);
    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const [active, setActive] = useState(0);
    const [selected, setSelected] = useState(0);
    const [dir, setDir] = useState<-1 | 0 | 1>(0);
    const selectedItem = GALLERY[selected];
    const changeSelected = (direction: number) => {
        setDir(direction >= 0 ? 1 : -1);
        setSelected(index => (index + direction + GALLERY.length) % GALLERY.length);
    };
    function move(direction: number) {
        const next = Math.max(0, Math.min(GALLERY.length - 1, active + direction));
        const target = track.current?.children[next] as HTMLElement | undefined;
        const first = track.current?.children[0] as HTMLElement | undefined;
        if (target && first) track.current?.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
        setActive(next);
    }
    useEffect(() => {
        const element = dialog.current;
        if (!element) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') { event.preventDefault(); element.close(); }
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                event.preventDefault();
                changeSelected(event.key === 'ArrowRight' ? 1 : -1);
            }
        };
        const onClose = () => {
            opener.current?.focus({ preventScroll: true });
        };
        element.addEventListener('keydown', onKey);
        element.addEventListener('close', onClose);
        return () => {
            element.removeEventListener('keydown', onKey);
            element.removeEventListener('close', onClose);
        };
    }, []);
    return (
        <section className="gallery section" id="gallery" aria-label="Архивные фотографии">
            <div className="container">
                <div className="gallery-controls" aria-label="Прокрутка галереи">
                    <span>{active + 1}<i> / {GALLERY.length}</i></span>
                    <button className="circle-button previous" aria-label="Предыдущий снимок" onClick={() => move(-1)} disabled={active === 0}><Icon /></button>
                    <button className="circle-button" aria-label="Следующий снимок" onClick={() => move(1)} disabled={active === GALLERY.length - 1}><Icon /></button>
                </div>
            </div>
            <div className="gallery-track" ref={track} onScroll={() => { const element = track.current; if (element) { const first = element.children[0] as HTMLElement; const second = element.children[1] as HTMLElement; const width = second.offsetLeft - first.offsetLeft; if (width) setActive(element.scrollWidth - element.clientWidth - element.scrollLeft < 3 ? GALLERY.length - 1 : Math.min(GALLERY.length - 1, Math.round(element.scrollLeft / width))); } }}>
                {GALLERY.map((item, index) => <button className="gallery-card" key={item.image} aria-label={`Открыть фото: ${item.title}`} onClick={event => { opener.current = event.currentTarget; setDir(0); setSelected(index); dialog.current?.showModal(); }}><div className="gallery-photo"><img src={asset(`/assets/images/${item.image}.webp`)} alt={item.subtitle} loading="lazy" decoding="async" /><span className="gallery-expand"><Icon name="plus" /></span></div><div className="gallery-caption"><span>{item.title}</span></div></button>)}
            </div>
            <dialog ref={dialog} className="lightbox" aria-label="Просмотр фотографий" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}><button className="lightbox-close circle-button" aria-label="Закрыть фото" onClick={() => dialog.current?.close()}><Icon name="close" /></button><figure
                onTouchStart={event => {
                    const point = event.touches[0];
                    touchStart.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
                }}
                onTouchEnd={event => {
                    const start = touchStart.current;
                    touchStart.current = null;
                    const end = event.changedTouches[0];
                    if (!start || !end || event.touches.length) return;
                    const dx = end.clientX - start.x;
                    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(end.clientY - start.y)) changeSelected(dx < 0 ? 1 : -1);
                }}
                onTouchCancel={() => { touchStart.current = null; }}
            ><img key={selectedItem.image} className="lightbox-photo" data-dir={dir} src={asset(`/assets/images/${selectedItem.image}.webp`)} alt={selectedItem.subtitle} /><figcaption key={`${selectedItem.image}-cap`} className="lightbox-cap" aria-live="polite"><span>{selectedItem.title}</span><small>{selected + 1} из {GALLERY.length}</small></figcaption></figure><button className="lightbox-previous circle-button previous" aria-label="Предыдущее фото" onClick={() => changeSelected(-1)}><Icon /></button><button className="lightbox-next circle-button" aria-label="Следующее фото" onClick={() => changeSelected(1)}><Icon /></button></dialog>
        </section>
    );
}
