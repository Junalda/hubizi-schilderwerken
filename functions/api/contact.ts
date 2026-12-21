// Cloudflare Pages Function port of src/pages/api/contact.ts
import { Resend } from 'resend';
import { SITE } from '../../src/data/site.ts';

// Server-side endpoint, niet vooraf renderen.

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  consent?: unknown;
  company?: string; // honeypot
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const onRequestPost = async ({ request, env }: { request: Request; env: Record<string, string | undefined> }) => {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return json({ error: 'Ongeldige aanvraag.' }, 400);
  }

  // Honeypot: gevuld = bot.
  if (payload.company && payload.company.trim() !== '') {
    return json({ ok: true });
  }

  const name = (payload.name ?? '').trim();
  const email = (payload.email ?? '').trim();
  const phone = (payload.phone ?? '').trim();
  const subject = (payload.subject ?? 'Algemene vraag').trim();
  const message = (payload.message ?? '').trim();

  // Validatie.
  const errors: string[] = [];
  if (name.length < 2) errors.push('Vul uw naam in.');
  if (!isEmail(email)) errors.push('Vul een geldig e-mailadres in.');
  if (message.length < 10) errors.push('Vul een bericht van minimaal 10 tekens in.');

  if (errors.length > 0) {
    return json({ error: errors.join(' ') }, 422);
  }

  const apiKey = env.RESEND_API_KEY;
  const fromEmail =
    env.CONTACT_FROM_EMAIL ||
    'HubIzi Schilderwerken <no-reply@hubizischilderwerken.nl>';
  const toEmail = env.CONTACT_TO_EMAIL || SITE.email;

  if (!apiKey) {
    console.error('RESEND_API_KEY ontbreekt in de omgevingsvariabelen.');
    return json(
      {
        error:
          'Het contactformulier is nog niet volledig geconfigureerd. Bel of app ons gerust rechtstreeks.',
      },
      500
    );
  }

  const resend = new Resend(apiKey);

  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    phone: phone ? escapeHtml(phone) : 'Niet opgegeven',
    subject: escapeHtml(subject),
    message: escapeHtml(message).replace(/\n/g, '<br />'),
  };

  const adminHtml = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;color:#16202e;">
      <div style="background:linear-gradient(135deg,#3a82c4,#26476b);padding:28px 32px;border-radius:16px 16px 0 0;">
        <h1 style="margin:0;color:#fff;font-size:20px;">Nieuwe aanvraag via de website</h1>
        <p style="margin:6px 0 0;color:rgba(255,255,255,.85);font-size:14px;">${safe.subject}</p>
      </div>
      <div style="border:1px solid #e7edf3;border-top:0;border-radius:0 0 16px 16px;padding:28px 32px;">
        <table style="width:100%;border-collapse:collapse;font-size:15px;">
          <tr><td style="padding:8px 0;color:#6b7686;width:120px;">Naam</td><td style="padding:8px 0;font-weight:600;">${safe.name}</td></tr>
          <tr><td style="padding:8px 0;color:#6b7686;">E-mail</td><td style="padding:8px 0;font-weight:600;"><a href="mailto:${safe.email}" style="color:#2f68a0;">${safe.email}</a></td></tr>
          <tr><td style="padding:8px 0;color:#6b7686;">Telefoon</td><td style="padding:8px 0;font-weight:600;">${safe.phone}</td></tr>
        </table>
        <div style="margin-top:20px;padding-top:20px;border-top:1px solid #e7edf3;">
          <p style="margin:0 0 8px;color:#6b7686;font-size:13px;text-transform:uppercase;letter-spacing:.08em;">Bericht</p>
          <p style="margin:0;font-size:15px;line-height:1.6;">${safe.message}</p>
        </div>
      </div>
      <p style="text-align:center;color:#9aa6b4;font-size:12px;margin:18px 0;">Verzonden via hubizischilderwerken.nl</p>
    </div>`;

  const confirmationHtml = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;color:#16202e;">
      <div style="background:linear-gradient(135deg,#7cbceb,#3a82c4);padding:32px;border-radius:16px 16px 0 0;text-align:center;">
        <h1 style="margin:0;color:#fff;font-size:22px;">Bedankt voor uw bericht!</h1>
      </div>
      <div style="border:1px solid #e7edf3;border-top:0;border-radius:0 0 16px 16px;padding:28px 32px;font-size:15px;line-height:1.65;">
        <p style="margin:0 0 16px;">Beste ${safe.name},</p>
        <p style="margin:0 0 16px;">Bedankt voor uw aanvraag bij <strong>HubIzi Schilderwerken</strong>. We hebben uw bericht goed ontvangen en nemen zo snel mogelijk (meestal binnen één werkdag) contact met u op.</p>
        <div style="background:#f7fafd;border-radius:12px;padding:16px 20px;margin:20px 0;">
          <p style="margin:0 0 6px;color:#6b7686;font-size:13px;text-transform:uppercase;letter-spacing:.08em;">Uw bericht</p>
          <p style="margin:0;color:#3c4655;">${safe.message}</p>
        </div>
        <p style="margin:0 0 4px;">Met vriendelijke groet,</p>
        <p style="margin:0;font-weight:600;">${SITE.owner}</p>
        <p style="margin:2px 0 0;color:#6b7686;font-size:14px;">HubIzi Schilderwerken · ${SITE.phoneDisplay}</p>
      </div>
      <p style="text-align:center;color:#9aa6b4;font-size:12px;margin:18px 0;font-style:italic;">${SITE.tagline}</p>
    </div>`;

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Nieuwe aanvraag: ${subject} van ${name}`,
      html: adminHtml,
    });

    if (error) {
      console.error('Resend fout (admin):', error);
      return json(
        { error: 'Versturen mislukt. Probeer het later opnieuw of bel ons.' },
        502
      );
    }

    // Bevestiging naar de klant (mag falen zonder de aanvraag te blokkeren).
    try {
      await resend.emails.send({
        from: fromEmail,
        to: [email],
        subject: 'Bedankt voor uw aanvraag bij HubIzi Schilderwerken',
        html: confirmationHtml,
      });
    } catch (confirmErr) {
      console.error('Resend fout (bevestiging):', confirmErr);
    }

    return json({ ok: true });
  } catch (err) {
    console.error('Onverwachte fout bij versturen:', err);
    return json(
      { error: 'Er ging iets mis bij het versturen. Probeer het later opnieuw.' },
      500
    );
  }
};

export const onRequest = () =>
  new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: { 'Content-Type': 'application/json', Allow: 'POST' } });
