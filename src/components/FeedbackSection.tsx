import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { EmailConfigurationError, sendSuggestionEmail } from '../utils/suggestionEmail';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const FeedbackSection: React.FC = () => {
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);
  const [sentTimestamp, setSentTimestamp] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<{
    message?: string;
    email?: string;
  }>({});

  const submittingRef = useRef(false);
  const lastSubmittedRef = useRef<string | null>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const handleMessageChange = (value: string) => {
    setMessage(value);
    if (fieldError.message && value.trim().length > 0) {
      setFieldError((prev) => ({ ...prev, message: undefined }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedbackBanner(null);
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (fieldError.email) {
      setFieldError((prev) => ({ ...prev, email: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
      setFeedbackBanner(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submittingRef.current) {
      return;
    }

    const trimmedMessage = message.trim();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    const nextErrors: { message?: string; email?: string } = {};

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter your suggestion, advice, or perspective before sending.';
    }

    if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address or leave this field blank.';
    }

    if (nextErrors.message || nextErrors.email) {
      setFieldError(nextErrors);
      setStatus('error');
      setFeedbackBanner(nextErrors.message || nextErrors.email || null);
      if (nextErrors.message) {
        messageRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      }
      return;
    }

    const submissionSignature = `${trimmedMessage.toLowerCase()}|${trimmedEmail.toLowerCase()}`;
    if (lastSubmittedRef.current === submissionSignature) {
      setStatus('error');
      setFeedbackBanner(
        'This suggestion was already submitted. Edit your message if you would like to send another note.'
      );
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    setFeedbackBanner(null);
    setFieldError({});

    const now = new Date();
    const formattedDateTime = now.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    try {
      await sendSuggestionEmail({
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
        submittedAt: `${formattedDateTime} (${now.toISOString()})`,
      });

      lastSubmittedRef.current = submissionSignature;
      setStatus('success');
      setSentTimestamp(formattedDateTime);
      setFeedbackBanner('Thank you — your suggestion has been sent directly to my inbox.');
      setMessage('');
      setName('');
      setEmail('');
    } catch (error) {
      setStatus('error');
      if (error instanceof EmailConfigurationError) {
        setFeedbackBanner(error.message);
      } else if (error instanceof Error && error.message) {
        setFeedbackBanner(error.message);
      } else {
        setFeedbackBanner(
          'Something went wrong while sending your suggestion. Please try again in a moment.'
        );
      }
    } finally {
      submittingRef.current = false;
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <section
      id="feedback"
      aria-labelledby="feedback-heading"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto border-t border-[#141413]/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Editorial Column: Label, Heading & Open Quote */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5C5B57]">
            SUGGESTIONS • ADVICE • NEW PERSPECTIVES
          </p>

          <h2
            id="feedback-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#141413] [text-wrap:balance]"
          >
            Always Room to Grow.
          </h2>

          <blockquote className="text-lg sm:text-xl leading-relaxed text-[#383734] max-w-md">
            &ldquo;Every perspective offers an opportunity to see things differently. I&apos;m
            always open to learning, improving and thinking better.&rdquo;
          </blockquote>

          <p className="text-xs sm:text-sm text-[#5C5B57] pt-1">
            Delivered directly to my inbox · Name and email remain optional
          </p>
        </motion.div>

        {/* Right Column: Minimal Suggestion & Advice Submission Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-8 lg:p-10 rounded-2xl border border-[#141413]/10 bg-white shadow-[0_12px_36px_-18px_rgba(20,20,19,0.06)] space-y-6"
          >
            {/* Primary Focus: Large Suggestion Text Area */}
            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="suggestion-message"
                  className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57]"
                >
                  Your Suggestion or Advice
                </label>
                <span className="text-xs text-[#5C5B57] tabular-nums">
                  {message.length}/4000
                </span>
              </div>

              <textarea
                ref={messageRef}
                id="suggestion-message"
                name="message"
                rows={7}
                maxLength={4000}
                required
                disabled={isSubmitting}
                value={message}
                onChange={(e) => handleMessageChange(e.target.value)}
                aria-invalid={Boolean(fieldError.message)}
                aria-describedby={fieldError.message ? 'suggestion-message-error' : undefined}
                placeholder="Share your suggestions, advice, constructive criticism or anything you think could help me improve..."
                className={`w-full min-h-[200px] sm:min-h-[220px] resize-y rounded-xl border bg-[#fcfcfa] px-4 py-3.5 text-[15px] sm:text-base leading-relaxed text-[#141413] placeholder:text-[#5C5B57]/70 transition-colors focus:outline-none focus:bg-white disabled:opacity-60 ${
                  fieldError.message
                    ? 'border-[#b91c1c] focus:border-[#b91c1c]'
                    : 'border-[#141413]/15 focus:border-[#141413]'
                }`}
              />

              {fieldError.message && (
                <p id="suggestion-message-error" className="text-xs text-[#b91c1c]">
                  {fieldError.message}
                </p>
              )}
            </div>

            {/* Optional Visitor Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="suggestion-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C5B57]"
                >
                  Name <span className="font-normal normal-case text-[#5C5B57]/80">(optional)</span>
                </label>
                <input
                  id="suggestion-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  disabled={isSubmitting}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#141413]/15 bg-[#fcfcfa] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#5C5B57]/70 transition-colors focus:outline-none focus:bg-white focus:border-[#141413] disabled:opacity-60"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="suggestion-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C5B57]"
                >
                  Email address{' '}
                  <span className="font-normal normal-case text-[#5C5B57]/80">(optional)</span>
                </label>
                <input
                  ref={emailRef}
                  id="suggestion-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={160}
                  disabled={isSubmitting}
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  aria-invalid={Boolean(fieldError.email)}
                  aria-describedby={fieldError.email ? 'suggestion-email-error' : undefined}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border bg-[#fcfcfa] px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#5C5B57]/70 transition-colors focus:outline-none focus:bg-white disabled:opacity-60 ${
                    fieldError.email
                      ? 'border-[#b91c1c] focus:border-[#b91c1c]'
                      : 'border-[#141413]/15 focus:border-[#141413]'
                  }`}
                />
                {fieldError.email && (
                  <p id="suggestion-email-error" className="text-xs text-[#b91c1c]">
                    {fieldError.email}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Row & Accessible Status Feedback */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-full bg-[#141413] text-[#fcfcfa] text-sm font-medium hover:bg-[#2c2c2a] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#141413]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Your Advice</span>
                  </>
                )}
              </button>

              <p className="text-xs text-[#5C5B57]">
                Includes submission date &amp; time automatically.
              </p>
            </div>

            {status === 'success' && feedbackBanner && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-[#059669]/25 bg-[#059669]/5 px-4 py-3.5 flex items-start gap-3 text-sm text-[#141413]"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <p className="font-medium">{feedbackBanner}</p>
                  {sentTimestamp && (
                    <p className="text-xs text-[#5C5B57] tabular-nums">
                      Sent on {sentTimestamp}
                    </p>
                  )}
                </div>
              </div>
            )}

            {status === 'error' && feedbackBanner && (
              <div
                role="alert"
                aria-live="assertive"
                className="rounded-xl border border-[#b91c1c]/25 bg-[#b91c1c]/5 px-4 py-3.5 flex items-start gap-3 text-sm text-[#7f1d1d]"
              >
                <AlertCircle
                  className="w-4 h-4 text-[#b91c1c] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>{feedbackBanner}</p>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};
