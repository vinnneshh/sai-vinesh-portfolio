export interface SuggestionPayload {
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}

export class EmailConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EmailConfigurationError';
  }
}

export async function sendSuggestionEmail(payload: SuggestionPayload): Promise<void> {
  const serviceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '').trim();
  const templateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '').trim();
  const publicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '').trim();

  if (!serviceId || !templateId || !publicKey) {
    throw new EmailConfigurationError(
      'Email delivery is not configured yet. Please complete the EmailJS environment variables before sending.'
    );
  }

  const trimmedName = payload.name.trim();
  const trimmedEmail = payload.email.trim();
  const trimmedMessage = payload.message.trim();

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          from_name: trimmedName || 'Anonymous Visitor',
          visitor_email: trimmedEmail || 'Not provided',
          reply_to: trimmedEmail || '',
          message: trimmedMessage,
          submitted_at: payload.submittedAt,
        },
      }),
    });

    if (!response.ok) {
      const errorDetail = await response.text().catch(() => '');
      throw new Error(
        errorDetail
          ? `Unable to send your suggestion (${response.status}): ${errorDetail}`
          : `Unable to send your suggestion right now (status ${response.status}).`
      );
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('The request timed out. Please check your connection and try again.');
    }
    throw err;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
