import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const response = (success, message, status) => NextResponse.json({success, message}, {status});

export async function POST(request) {
  try {
    let data;
    try {
      const raw = await request.text();
      if (raw.length > 16000) return response(false, 'Message is too long.', 413);
      data = JSON.parse(raw);
    } catch {
      return response(false, 'Invalid request.', 400);
    }
    const { name, email, message, website } = data || {};
    if (website) return response(true, 'Message received.', 200);
    if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
      return response(false, 'Please complete all fields.', 400);
    }
    const cleanName = name.trim(), cleanEmail = email.trim(), cleanMessage = message.trim();
    if (!cleanName || cleanName.length > 100 || /[\r\n]/.test(cleanName) ||
        cleanEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
        !cleanMessage || cleanMessage.length > 4000) {
      return response(false, 'Please check the entered details.', 400);
    }
    const sender = process.env.EMAIL_ADDRESS;
    const pass = process.env.GMAIL_PASSKEY;
    if (!sender || !pass) return response(false, 'The message service is unavailable. Please use the email link.', 503);
    const text = 'New portfolio message from ' + cleanName + '\nEmail: ' + cleanEmail + '\n\n' + cleanMessage;
    const transporter = nodemailer.createTransport({
      service: 'gmail', auth: { user: sender, pass },
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000
    });
    await transporter.sendMail({
      from: sender, to: sender, replyTo: cleanEmail,
      subject: 'Portfolio inquiry from ' + cleanName, text
    });
    // Preserve optional existing notification setup; never log credentials or message content.
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (token && chatId) {
      try {
        await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text: text.slice(0, 4000) }),
          signal: AbortSignal.timeout(5000)
        });
      } catch { /* Email already sent. */ }
    }
    return response(true, 'Your message was sent.', 200);
  } catch {
    console.error('Portfolio contact delivery failed.');
    return response(false, 'Unable to send your message. Please use the email link.', 503);
  }
}
