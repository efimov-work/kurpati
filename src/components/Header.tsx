'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { primaryNavigation } from '@/lib/navigation';
import Brand from './Brand';
import Icon from './Icon';

export default function Header() {
    const pathname = (usePathname() || '/').replace(/\/$/, '') || '/';
    const [menuPath, setMenuPath] = useState<string | null>(null);
    const toggle = useRef<HTMLButtonElement>(null);
    const open = menuPath === pathname;
    const home = pathname === '/';

    useEffect(() => {
        if (!open) return;
        document.body.classList.add('menu-open');
        const handleKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuPath(null);
                toggle.current?.focus();
            }
        };
        const breakpoint = matchMedia('(max-width: 1000px)');
        const handleBreakpoint = () => { if (!breakpoint.matches) setMenuPath(null); };
        document.addEventListener('keydown', handleKey);
        breakpoint.addEventListener('change', handleBreakpoint);
        return () => {
            document.body.classList.remove('menu-open');
            document.removeEventListener('keydown', handleKey);
            breakpoint.removeEventListener('change', handleBreakpoint);
        };
    }, [open]);

    function links(mobile = false) {
        return primaryNavigation.map(({ path, label }) => (
            <Link
                href={path}
                key={path}
                aria-current={path === pathname ? 'page' : path === '/guide' && pathname.startsWith('/guide/') ? 'location' : undefined}
                onClick={mobile ? () => setMenuPath(null) : undefined}
            >
                {label}{mobile && <Icon />}
            </Link>
        ));
    }

    return (
        <header className={`header${home ? '' : ' header-inner-page'}${open ? ' header-menu-open' : ''}`}>
            <div className="header-inner">
                <Brand />
                <nav className="desktop-nav" aria-label="Основная навигация">{links()}</nav>
                <button className="button button-header" data-request="Обратный звонок из шапки">Перезвоните мне <Icon /></button>
                <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls={open ? 'mobile-navigation' : undefined} aria-label={open ? 'Закрыть меню' : 'Открыть меню'} onClick={() => setMenuPath(open ? null : pathname)}><Icon name={open ? 'close' : 'menu'} /></button>
            </div>
            {open && <nav className="mobile-nav" id="mobile-navigation" aria-label="Основная навигация">{links(true)}<button className="button button-blue" data-request="Обратный звонок из меню" onClick={() => setMenuPath(null)}>Перезвоните мне <Icon /></button></nav>}
        </header>
    );
}
