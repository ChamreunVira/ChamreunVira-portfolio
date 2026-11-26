import https from 'node:https';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

interface ContactPayload {
  topic?: unknown;
  name?: unknown;
  replyTo?: unknown;
  message?: unknown;
  website?: unknown;
}

function escapeHtml(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function asTrimmedString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function postJsonIpv4(url: string, body: unknown): Promise<{ statusCode: number; body: string }> {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = https.request(
      url,
      {
        method: 'POST',
        family: 4,
        timeout: 10000,
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode ?? 500,
            body: Buffer.concat(chunks).toString('utf8'),
          });
        });
      },
    );

    req.on('timeout', () => {
      req.destroy(new Error('Request to Telegram timed out'));
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  // Silently accept honeypot submissions from bots.
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const topic = asTrimmedString(payload.topic, 60) || 'General';
  const name = asTrimmedString(payload.name, 100) || 'Anonymous';
  const replyTo = asTrimmedString(payload.replyTo, 120);
  const message = asTrimmedString(payload.message, 2000);

  if (!message) {
    return NextResponse.json({ error: 'Please write a short note before sending.' }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json({ error: 'Telegram bot is not configured on the server.' }, { status: 500 });
  }

  const lines = [
    `<b>New Portfolio Message</b>`,
    `<b>Topic:</b> ${escapeHtml(topic)}`,
    `<b>From:</b> ${escapeHtml(name)}`,
    replyTo ? `<b>Reply to:</b> ${escapeHtml(replyTo)}` : null,
    '',
    escapeHtml(message),
  ].filter((line): line is string => line !== null);

  try {
    const telegramRes = await postJsonIpv4(`https://api.telegram.org/bot${token}/sendMessage`, {
      chat_id: chatId,
      text: lines.join('\n'),
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    });

    if (telegramRes.statusCode < 200 || telegramRes.statusCode >= 300) {
      console.error('Telegram API error:', telegramRes.statusCode, telegramRes.body);
      return NextResponse.json(
        { error: 'Could not deliver message to Telegram. Please try again or use a direct link.' },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Telegram network error:', error);
    return NextResponse.json({ error: 'Network error while reaching Telegram. Please try again.' }, { status: 502 });
  }
}
