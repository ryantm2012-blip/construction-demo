import path from 'node:path';

export const DESTINATION_EMAIL = 'ryantm2012@gmail.com';

export const ALLOWED_SERVICES = [
  'General home repairs',
  'Painting',
  'Plumbing',
  'Electrical work',
  'Renovations',
  'Construction',
  'Roofing',
  'Custom project',
  'Other',
] as const;

export const ALLOWED_BUDGETS = [
  'Not sure yet',
  'Under R1,000',
  'R1,000–R5,000',
  'R5,000–R10,000',
  'R10,000–R25,000',
  'R25,000+',
] as const;

export const ALLOWED_CONTACT_METHODS = [
  'Email',
  'WhatsApp',
  'Either is fine',
] as const;

const ALLOWED_IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const MAX_ATTACHMENT_COUNT = 3;
const MAX_SINGLE_FILE_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_TOTAL_ATTACHMENT_BYTES = 4 * 1024 * 1024; // 4 MB

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 6;
const ipSubmissionLog = new Map<string, number[]>();

export interface IncomingAttachment {
  filename: unknown;
  mimeType: unknown;
  contentBase64: unknown;
}

export interface ValidatedAttachment {
  filename: string;
  content: string; // base64
  sizeBytes: number;
}

export interface QuoteProcessResult {
  status: number;
  body: {
    ok: boolean;
    code?: string;
    error?: string;
    message?: string;
    submittedAt?: string;
    attachmentCount?: number;
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeFilename(rawName: string): string {
  const base = path.basename(rawName).replace(/[^a-zA-Z0-9._-]/g, '_');
  return base.slice(0, 80) || 'photo.jpg';
}

function hasValidImageMagicBytes(buf: Buffer, mimeType: string): boolean {
  if (buf.length < 12) return false;

  if (mimeType === 'image/jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }

  if (mimeType === 'image/png') {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }

  if (mimeType === 'image/webp') {
    return (
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }

  return false;
}

export function checkRateLimit(clientIp: string): boolean {
  const now = Date.now();
  const key = clientIp || 'unknown';

  // Periodically prune stale IP keys so memory stays bounded
  if (ipSubmissionLog.size > 500) {
    for (const [ip, timestamps] of ipSubmissionLog.entries()) {
      const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) {
        ipSubmissionLog.delete(ip);
      } else {
        ipSubmissionLog.set(ip, active);
      }
    }
  }

  const recent = (ipSubmissionLog.get(key) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissionLog.set(key, recent);
    return false;
  }

  recent.push(now);
  ipSubmissionLog.set(key, recent);
  return true;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  if (/[\r\n]/.test(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export async function processQuoteSubmission(
  payload: Record<string, unknown>,
  clientIp: string
): Promise<QuoteProcessResult> {
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        ok: false,
        code: 'RATE_LIMITED',
        error:
          'Too many requests from your connection. Please wait a few minutes or contact RYAFFAN directly on WhatsApp.',
      },
    };
  }

  // Honeypot spam check
  const honeypot = cleanString(payload.website, 200);
  if (honeypot.length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'SPAM_DETECTED',
        error: 'Submission could not be verified. Please refresh and try again.',
      },
    };
  }

  const mode = payload.mode === 'quick' ? 'quick' : 'quotation';
  const fullName = cleanString(payload.fullName, 120);
  const email = cleanString(payload.email, 254);
  const service = cleanString(payload.service, 80);
  const description = cleanString(payload.description, 4000);

  if (fullName.length < 2) {
    return {
      status: 400,
      body: { ok: false, error: 'Please enter your full name.' },
    };
  }

  if (!isValidEmail(email)) {
    return {
      status: 400,
      body: { ok: false, error: 'Please enter a valid email address.' },
    };
  }

  if (!ALLOWED_SERVICES.includes(service as (typeof ALLOWED_SERVICES)[number])) {
    return {
      status: 400,
      body: { ok: false, error: 'Please select a valid service category.' },
    };
  }

  const minDescLength = mode === 'quick' ? 5 : 10;
  if (description.length < minDescLength) {
    return {
      status: 400,
      body: {
        ok: false,
        error:
          mode === 'quick'
            ? 'Please briefly describe how we can help.'
            : 'Please provide at least a short description of your project or repair.',
      },
    };
  }

  let phone = 'Not provided (Quick Contact)';
  let location = 'Not provided (Quick Contact)';
  let budget = 'Not specified';
  let preferredContact = 'Email';

  if (mode === 'quotation') {
    phone = cleanString(payload.phone, 35);
    location = cleanString(payload.location, 150);
    const rawBudget = cleanString(payload.budget, 60) || 'Not sure yet';
    const rawPreferredContact = cleanString(payload.preferredContact, 40);

    if (!/^[+\d\s()-]{7,35}$/.test(phone)) {
      return {
        status: 400,
        body: {
          ok: false,
          error: 'Please enter a valid WhatsApp or phone number.',
        },
      };
    }

    if (location.length < 2) {
      return {
        status: 400,
        body: {
          ok: false,
          error: 'Please enter your project location or suburb.',
        },
      };
    }

    if (!ALLOWED_BUDGETS.includes(rawBudget as (typeof ALLOWED_BUDGETS)[number])) {
      return {
        status: 400,
        body: { ok: false, error: 'Please select a valid budget range.' },
      };
    }
    budget = rawBudget;

    if (
      !ALLOWED_CONTACT_METHODS.includes(
        rawPreferredContact as (typeof ALLOWED_CONTACT_METHODS)[number]
      )
    ) {
      return {
        status: 400,
        body: {
          ok: false,
          error: 'Please select a preferred contact method.',
        },
      };
    }
    preferredContact = rawPreferredContact;
  }

  // Validate optional photo attachments
  const validatedAttachments: ValidatedAttachment[] = [];
  if (payload.attachments !== undefined && payload.attachments !== null) {
    if (!Array.isArray(payload.attachments)) {
      return {
        status: 400,
        body: { ok: false, error: 'Invalid attachments payload.' },
      };
    }

    if (payload.attachments.length > MAX_ATTACHMENT_COUNT) {
      return {
        status: 400,
        body: {
          ok: false,
          error: `You can upload at most ${MAX_ATTACHMENT_COUNT} photos per request.`,
        },
      };
    }

    let totalBytes = 0;

    for (const rawItem of payload.attachments as IncomingAttachment[]) {
      const rawName = cleanString(rawItem?.filename, 160);
      const mimeType = cleanString(rawItem?.mimeType, 64).toLowerCase();
      const rawBase64 =
        typeof rawItem?.contentBase64 === 'string'
          ? rawItem.contentBase64.trim()
          : '';

      const ext = path.extname(rawName).toLowerCase();
      if (!ALLOWED_IMAGE_EXTENSIONS.has(ext) || !ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
        return {
          status: 400,
          body: {
            ok: false,
            error:
              'Only JPG, PNG, and WebP photo files are permitted. Executable or unsupported files cannot be uploaded.',
          },
        };
      }

      // Strip optional data URL prefix if present, then decode and verify base64
      const base64Body = rawBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
      if (!base64Body || !/^[A-Za-z0-9+/=]+$/.test(base64Body)) {
        return {
          status: 400,
          body: { ok: false, error: `Invalid image encoding for "${sanitizeFilename(rawName)}".` },
        };
      }

      const decoded = Buffer.from(base64Body, 'base64');
      if (decoded.length === 0 || decoded.length > MAX_SINGLE_FILE_BYTES) {
        return {
          status: 400,
          body: {
            ok: false,
            error: `Photo "${sanitizeFilename(rawName)}" must be under 2 MB.`,
          },
        };
      }

      totalBytes += decoded.length;
      if (totalBytes > MAX_TOTAL_ATTACHMENT_BYTES) {
        return {
          status: 400,
          body: {
            ok: false,
            error: 'Total uploaded photo size must not exceed 4 MB.',
          },
        };
      }

      if (!hasValidImageMagicBytes(decoded, mimeType)) {
        return {
          status: 400,
          body: {
            ok: false,
            error: `File "${sanitizeFilename(rawName)}" does not match a valid JPG, PNG, or WebP image signature.`,
          },
        };
      }

      validatedAttachments.push({
        filename: sanitizeFilename(rawName),
        content: decoded.toString('base64'),
        sizeBytes: decoded.length,
      });
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error:
          'Direct email delivery is not configured yet. Set the RESEND_API_KEY environment variable (and optionally RESEND_FROM_EMAIL) in your server or Vercel project settings to enable email sending. In the meantime, you can send your exact details directly via WhatsApp.',
      },
    };
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    'RYAFFAN Quotes <onboarding@resend.dev>';
  const submittedAt = new Date().toISOString();
  const formattedTime = new Date(submittedAt).toLocaleString('en-ZA', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Johannesburg',
  });

  const subjectPrefix =
    mode === 'quick' ? 'Quick Enquiry' : 'New Quotation Request';
  const subject = `[RYAFFAN] ${subjectPrefix}: ${service} — ${fullName}`;

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #252D36; max-width: 640px; margin: 0 auto; border: 1px solid #D6E0EB; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #102B46; color: #FFFFFF; padding: 24px 28px; border-bottom: 4px solid #D6AC52;">
        <h1 style="margin: 0; font-size: 20px; letter-spacing: 0.04em;">RYAFFAN</h1>
        <p style="margin: 6px 0 0; font-size: 13px; color: #EDF3F8;">${escapeHtml(subjectPrefix)} via Website</p>
      </div>
      <div style="padding: 24px 28px; background-color: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; font-weight: 700; width: 180px; color: #102B46;">Customer Name:</td>
            <td style="padding: 8px 0;">${escapeHtml(fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #102B46;">Email Address:</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #245A91;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #102B46;">Phone / WhatsApp:</td>
            <td style="padding: 8px 0;">${escapeHtml(phone)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #102B46;">Service Requested:</td>
            <td style="padding: 8px 0;">${escapeHtml(service)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #102B46;">Project Location:</td>
            <td style="padding: 8px 0;">${escapeHtml(location)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #102B46;">Estimated Budget:</td>
            <td style="padding: 8px 0;">${escapeHtml(budget)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #102B46;">Preferred Contact:</td>
            <td style="padding: 8px 0;">${escapeHtml(preferredContact)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #102B46;">Submitted At:</td>
            <td style="padding: 8px 0;">${escapeHtml(formattedTime)} (SAST)</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background-color: #EDF3F8; border-radius: 6px;">
          <p style="margin: 0 0 8px; font-weight: 700; color: #102B46; font-size: 13px;">PROJECT DESCRIPTION</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(description)}</p>
        </div>
        <p style="margin: 18px 0 0; font-size: 12px; color: #52606D;">
          Attached photos: ${validatedAttachments.length}. Reply directly to this email to respond to ${escapeHtml(fullName)}.
        </p>
      </div>
    </div>
  `;

  const textBody = [
    `RYAFFAN — ${subjectPrefix}`,
    `Customer Name: ${fullName}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    `Service: ${service}`,
    `Location: ${location}`,
    `Estimated Budget: ${budget}`,
    `Preferred Contact: ${preferredContact}`,
    `Submitted At: ${formattedTime} (SAST)`,
    `Photos Attached: ${validatedAttachments.length}`,
    '',
    'Project Description:',
    description,
  ].join('\n');

  try {
    const resendPayload: Record<string, unknown> = {
      from: fromEmail,
      to: [DESTINATION_EMAIL],
      reply_to: email,
      subject,
      html: htmlBody,
      text: textBody,
    };

    if (validatedAttachments.length > 0) {
      resendPayload.attachments = validatedAttachments.map((att) => ({
        filename: att.filename,
        content: att.content,
      }));
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(resendPayload),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error('Resend API rejected request:', response.status, errorText);
      return {
        status: 502,
        body: {
          ok: false,
          code: 'EMAIL_PROVIDER_ERROR',
          error:
            'The email service could not deliver your request at the moment. Please check your RESEND_API_KEY and verified sender address (RESEND_FROM_EMAIL), or send your request directly via WhatsApp.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        message: 'Quotation request emailed successfully.',
        submittedAt,
        attachmentCount: validatedAttachments.length,
      },
    };
  } catch (err) {
    console.error('Unexpected error sending email:', err);
    return {
      status: 502,
      body: {
        ok: false,
        code: 'EMAIL_NETWORK_ERROR',
        error:
          'Unable to reach the email delivery service right now. Please try again or use the WhatsApp option below.',
      },
    };
  }
}
