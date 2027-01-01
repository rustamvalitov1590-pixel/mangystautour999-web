import type { IncomingMessage, ServerResponse } from 'node:http';

interface InquiryPayload {
  type?: 'booking' | 'configurator' | 'review';
  name?: string;
  email?: string;
  phone?: string;
  tour?: string;
  format?: string;
  date?: string;
  guests?: string | number;
  country?: string;
  notes?: string;
  website?: string; // honeypot
  utm?: Record<string, string>;
  pageUrl?: string;
  rating?: number;
}

export default async function handler(req: IncomingMessage & { body?: InquiryPayload }, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
    return;
  }

  try {
    let body: InquiryPayload = req.body ?? {};
    if (typeof body === 'string') {
      body = JSON.parse(body);
    } else if (!body || Object.keys(body).length === 0) {
      const chunks: Buffer[] = [];
      for await (const chunk of req) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const raw = Buffer.concat(chunks).toString('utf8');
      if (raw) body = JSON.parse(raw);
    }

    // Silent honeypot drop for spam bots
    if (body.website && String(body.website).trim() !== '') {
      res.statusCode = 200;
      res.end(JSON.stringify({ ok: true, reference: 'MT999-OK' }));
      return;
    }

    const name = String(body.name || '').trim().slice(0, 120);
    const phone = String(body.phone || '').trim().slice(0, 40);
    const email = String(body.email || '').trim().slice(0, 120);

    if (!name || (!phone && !email && body.type !== 'review')) {
      res.statusCode = 400;
      res.end(JSON.stringify({ ok: false, error: 'Please provide your name and phone/WhatsApp or email.' }));
      return;
    }

    const reference = `MT999-${Date.now().toString(36).toUpperCase().slice(-5)}`;
    const summaryLines = [
      `New ${body.type || 'booking'} [${reference}]`,
      `Name: ${name}`,
      phone ? `Phone/WhatsApp: ${phone}` : '',
      email ? `Email: ${email}` : '',
      body.tour ? `Tour: ${body.tour}` : '',
      body.format ? `Format: ${body.format}` : '',
      body.date ? `Preferred date: ${body.date}` : '',
      body.guests ? `Travelers: ${body.guests}` : '',
      body.country ? `Country: ${body.country}` : '',
      body.rating ? `Rating: ${body.rating}/5` : '',
      body.notes ? `Notes: ${String(body.notes).slice(0, 1000)}` : '',
      body.pageUrl ? `Page: ${body.pageUrl}` : '',
    ].filter(Boolean);

    const textMessage = summaryLines.join('\n');

    // Optional Telegram bot forwarding (configured via Vercel Environment Variables)
    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChat = process.env.TELEGRAM_CHAT_ID;
    if (tgToken && tgChat) {
      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: tgChat, text: textMessage }),
      }).catch(() => {});
    }

    // Optional CRM / Make / Google Sheets webhook (server-side only, never exposed in HTML)
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reference, ...body, receivedAt: new Date().toISOString() }),
      }).catch(() => {});
    }

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        ok: true,
        reference,
        whatsappText: summaryLines.join(' | '),
      }),
    );
  } catch {
    res.statusCode = 400;
    res.end(JSON.stringify({ ok: false, error: 'Invalid request payload.' }));
  }
}
