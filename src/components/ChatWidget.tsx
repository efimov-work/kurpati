'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { asset } from '@/lib/asset';
import { CHAT } from '@/lib/chat';
import { answer, topicById } from '@/lib/chatEngine';
import Icon from './Icon';

const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === '1';

type Msg = { from: 'bot' | 'me'; text: string };

const T = CHAT.theme;
const SESSION_KEY = 'kurpati:chat:session';

function session(): string {
    try {
        let id = sessionStorage.getItem(SESSION_KEY);
        if (!id) {
            id = Math.random().toString(36).slice(2, 8);
            sessionStorage.setItem(SESSION_KEY, id);
        }
        return id;
    } catch {
        return 'anon';
    }
}

function forward(text: string, reply: string, phone: string) {
    return fetch(asset('/api/chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session: session(), page: location.pathname + location.hash, text, reply, phone }),
        keepalive: true
    });
}

const fab: CSSProperties = {
    position: 'fixed',
    right: 'max(16px, env(safe-area-inset-right))',
    bottom: 'max(16px, env(safe-area-inset-bottom))',
    zIndex: 45,
    width: 50,
    height: 50,
    borderRadius: '50%',
    border: '1px solid rgba(138, 195, 207, 0.35)',
    background: T.accent,
    color: T.accentText,
    cursor: 'pointer',
    boxShadow: '0 12px 28px -8px rgba(23, 62, 74, 0.5)',
    display: 'grid',
    placeItems: 'center'
};

const chip: CSSProperties = {
    border: `1px solid ${T.line}`,
    background: '#faf8f3',
    color: T.text,
    borderRadius: 3,
    padding: '7px 11px',
    fontSize: 13,
    lineHeight: 1.25,
    cursor: 'pointer',
    textAlign: 'left',
    minHeight: 36
};

export default function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: CHAT.greeting }]);
    const [next, setNext] = useState<string[]>(CHAT.start);
    const [typing, setTyping] = useState(false);
    const [input, setInput] = useState('');
    const list = useRef<HTMLDivElement>(null);

    useEffect(() => {
        list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
    }, [msgs, typing]);

    const ask = async (text: string, topicId?: string) => {
        const clean = text.trim();
        if (!clean || typing) return;
        const reply = answer(CHAT, clean, topicId);
        setMsgs(m => [...m, { from: 'me', text: clean }]);
        setNext([]);
        if (staticExport && reply.phone) {
            setMsgs(m => [...m, { from: 'bot', text: 'В этом чате номер не отправляется. Способы связи указаны в разделе «Контакты».' }]);
            setNext(reply.next);
            return;
        }

        if (!reply.phone) {
            setMsgs(m => [...m, { from: 'bot', text: reply.text }]);
            setNext(reply.next);
            if (!staticExport) void forward(clean, reply.text, '').catch(() => undefined);
            return;
        }

        setTyping(true);
        try {
            const response = await forward(clean, reply.text, reply.phone);
            const data = await response.json().catch(() => null);
            if (!response.ok || data?.accepted !== true) {
                const msg = response.status === 503
                    ? 'Предварительный просмотр: сохранение заявок пока не подключено. Подробности доступны в разделе «Контакты».'
                    : 'Не удалось сохранить номер. Попробуйте оставить заявку через раздел «Контакты».';
                setMsgs(m => [...m, { from: 'bot', text: msg }]);
            } else {
                setMsgs(m => [...m, { from: 'bot', text: reply.text }]);
            }
            setNext(reply.next);
        } catch {
            setMsgs(m => [...m, { from: 'bot', text: 'Не удалось сохранить номер. Попробуйте оставить заявку через раздел «Контакты».' }]);
            setNext(['contact']);
        } finally {
            setTyping(false);
        }
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        const val = input;
        setInput('');
        void ask(val);
    };

    return (
        <>
            {open && (
                <div
                    role="dialog"
                    aria-label={CHAT.subtitle}
                    style={{
                        position: 'fixed',
                        right: 'max(16px, env(safe-area-inset-right))',
                        bottom: 'calc(max(16px, env(safe-area-inset-bottom)) + 60px)',
                        zIndex: 45,
                        width: 'min(365px, calc(100vw - 32px))',
                        maxHeight: 'min(520px, calc(100dvh - 108px))',
                        display: 'flex',
                        flexDirection: 'column',
                        background: T.bg,
                        color: T.text,
                        border: `1px solid ${T.line}`,
                        borderRadius: 6,
                        boxShadow: '0 22px 48px -18px rgba(23, 62, 74, 0.4)',
                        overflow: 'hidden',
                        animation: 'dialog-in .22s cubic-bezier(.16,1,.3,1)'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '12px 14px', background: T.accent, color: T.accentText }}>
                        <div>
                            <div style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: 18, lineHeight: 1.2 }}>{CHAT.title}</div>
                            <div style={{ fontSize: 12, opacity: 0.85 }}>{CHAT.subtitle}</div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Закрыть помощника"
                            style={{ width: 38, height: 38, display: 'grid', placeItems: 'center', background: 'transparent', color: 'inherit', borderRadius: 3 }}
                        >
                            <Icon name="close" />
                        </button>
                    </div>

                    <div ref={list} style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {msgs.map((m, i) => (
                            <div
                                key={i}
                                style={{
                                    alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start',
                                    maxWidth: '86%',
                                    padding: '9px 13px',
                                    borderRadius: 4,
                                    fontSize: 14,
                                    lineHeight: 1.48,
                                    whiteSpace: 'pre-line',
                                    ...(m.from === 'me' ? { background: T.accent, color: T.accentText } : { background: '#faf8f3', border: `1px solid ${T.line}` })
                                }}
                            >
                                {m.text}
                            </div>
                        ))}
                        {typing && (
                            <div style={{ alignSelf: 'flex-start', padding: '9px 13px', borderRadius: 4, background: T.panel, color: T.muted, fontSize: 13.5 }}>
                                Отправляем…
                            </div>
                        )}
                        {next.length > 0 && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                                {next.map(id => {
                                    const t = topicById(CHAT, id);
                                    return t ? (
                                        <button type="button" key={id} style={chip} onClick={() => void ask(t.label, t.id)}>
                                            {t.label}
                                        </button>
                                    ) : null;
                                })}
                            </div>
                        )}
                    </div>

                    <form onSubmit={submit} style={{ display: 'flex', gap: 8, padding: 12, borderTop: `1px solid ${T.line}`, background: T.panel }}>
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder={staticExport ? 'Напишите вопрос' : 'Вопрос или номер телефона'}
                            aria-label="Сообщение"
                            maxLength={500}
                            style={{ flex: 1, minWidth: 0, fontSize: 15, padding: '9px 11px', borderRadius: 3, border: `1px solid ${T.line}`, background: '#faf8f3', color: T.text, outline: 'none' }}
                        />
                        <button
                            type="submit"
                            aria-label="Отправить"
                            disabled={typing}
                            style={{ width: 42, height: 42, borderRadius: 3, background: T.accent, color: T.accentText, display: 'grid', placeItems: 'center', flexShrink: 0 }}
                        >
                            <Icon name="arrow" />
                        </button>
                    </form>

                    <div style={{ padding: '0 12px 10px', background: T.panel, fontSize: 12.5 }}>
                        <Link href="/contacts" onClick={() => setOpen(false)} style={{ color: T.accent, textDecoration: 'underline', textUnderlineOffset: 3 }}>
                            Открыть контакты и частые вопросы
                        </Link>
                    </div>
                </div>
            )}

            <button
                type="button"
                style={fab}
                onClick={() => setOpen(v => !v)}
                aria-label={open ? 'Закрыть помощника' : 'Открыть помощника'}
                aria-expanded={open}
            >
                {open ? (
                    <Icon name="close" />
                ) : (
                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                    </svg>
                )}
            </button>
        </>
    );
}
