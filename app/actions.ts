'use server';

import { z } from 'zod';
import { Resend } from 'resend';

export type ContactState = {
  status: 'idle' | 'success' | 'error';
  message: string;
};

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0),
});

export async function sendContact(
  _previous: ContactState,
  form: FormData
): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: form.get('name'),
    email: form.get('email'),
    message: form.get('message'),
    website: form.get('website'),
  });

  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Please check your name, email and message.',
    };
  }

  const { name, email, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return {
      status: 'error',
      message:
        'Contact form is not configured yet. Please use GitHub to reach me.',
    };
  }

  // Optional distributed rate limiting using Upstash Redis
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    const { headers } = await import('next/headers');

    const ip =
      (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown';

    const day = new Date().toISOString().slice(0, 10);
    const keyName = `contact:${day}:${ip}`;

    try {
      const response = await fetch(
        `${redisUrl}/incr/${encodeURIComponent(keyName)}`,
        {
          headers: {
            Authorization: `Bearer ${redisToken}`,
          },
          cache: 'no-store',
        }
      );

      if (!response.ok) {
        throw new Error('Rate limiter unavailable');
      }

      const data: unknown = await response.json();

      const count =
        typeof data === 'object' &&
        data !== null &&
        'result' in data
          ? Number(data.result)
          : NaN;

      if (!Number.isFinite(count)) {
        throw new Error('Invalid rate limit');
      }

      if (count === 1) {
        await fetch(
          `${redisUrl}/expire/${encodeURIComponent(keyName)}/86400`,
          {
            headers: {
              Authorization: `Bearer ${redisToken}`,
            },
            cache: 'no-store',
          }
        );
      }

      if (count > 5) {
        return {
          status: 'error',
          message:
            'Daily message limit reached. Please try again tomorrow.',
        };
      }
    } catch {
      return {
        status: 'error',
        message:
          'Contact form temporarily unavailable. Please use GitHub.',
      };
    }
  }

  try {
    const resend = new Resend(apiKey);

    // FIX: Keep the regular expression on one line.
    const safeName = name.replace(/[\r\n]/g, ' ');

    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio message from ${safeName}`,
      text: `From: ${name} (${email})\n\n${message}`,
    });

    if (result.error) {
      throw new Error(result.error.message);
    }

    return {
      status: 'success',
      message: 'Message sent. Thanks for reaching out!',
    };
  } catch {
    return {
      status: 'error',
      message:
        'Could not send the message. Please try again later.',
    };
  }
}