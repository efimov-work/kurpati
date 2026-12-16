import { NextResponse } from 'next/server';
import { CHAT } from '@/lib/chat';
import { allow, notifyOwner, oneLine, readBody, recordLead, validPhone } from '@/lib/server/lead';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await readBody(request);
    } catch (error) {
        return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : 'bad_json' }, { status: error instanceof Error && error.message === 'too_large' ? 413 : 400 });
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return NextResponse.json({ ok: false, error: 'bad_fields' }, { status: 400 });
    }
    const fields = body as Record<string, unknown>;
    const phone = oneLine(fields.phone, 25);
    const text = oneLine(fields.text, 500);
    const page = oneLine(fields.page, 200);

    if (!phone) return NextResponse.json({ ok: true, accepted: false });
    if (process.env.LEADS_ENABLED !== '1') return NextResponse.json({ ok: false, accepted: false, error: 'not_configured' }, { status: 503 });
    if (!validPhone(phone)) return NextResponse.json({ ok: false, accepted: false, error: 'bad_phone' }, { status: 400 });
    if (!allow(phone.replace(/\D/g, ''))) return NextResponse.json({ ok: false, accepted: false, error: 'rate_limited' }, { status: 429 });

    try {
        const lead = await recordLead({
            kind: 'chat',
            name: `${CHAT.site}: Помощник`,
            phone,
            consent: true,
            interest: text || 'Запрос из помощника',
            source: page || '/'
        });
        await notifyOwner(lead);
        return NextResponse.json({ ok: true, accepted: true, id: lead.id }, { status: 202 });
    } catch {
        return NextResponse.json({ ok: false, accepted: false, error: 'storage_unavailable' }, { status: 503 });
    }
}
