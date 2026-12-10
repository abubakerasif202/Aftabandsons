'use client';

import React, { useRef, useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Phone,
  MessageSquare,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { COMPANY_INFO } from '@/lib/transport-data';
import {
  buildMailtoQuoteUrl,
  buildWhatsAppQuoteUrl,
  formatReferenceId,
  shouldClearQuoteForm,
  validateQuotePayload,
} from '@/lib/quote-validation';

interface QuoteFormProps {
  sectionIndex?: string;
  initialService?: string;
  compactHeader?: boolean;
}

interface FallbackDispatchActions {
  referenceId: string;
  delivered: boolean;
  pickup: string;
  delivery: string;
  whatsappUrl: string;
  mailtoUrl: string;
  statusLabel: string;
}

export function QuoteFormSection({
  sectionIndex = '07. Request a Quote',
  initialService = '',
  compactHeader = false,
}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [userSelectedService, setUserSelectedService] = useState<string | null>(null);
  const service = userSelectedService !== null ? userSelectedService : initialService;
  const [pickup, setPickup] = useState('');
  const [delivery, setDelivery] = useState('');
  const [date, setDate] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [details, setDetails] = useState('');
  // Hidden honeypot field for automated bot deterrence
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [statusType, setStatusType] = useState<'idle' | 'error' | 'dispatched'>('idle');
  const [statusMessage, setStatusMessage] = useState(
    'Direct commercial freight quoting with Aftab & Sons operations.'
  );
  const [dispatchActions, setDispatchActions] = useState<FallbackDispatchActions | null>(null);

  const draft = useRef<{ payload: string; key: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateQuotePayload({
      name,
      email,
      phone,
      service,
      pickup,
      delivery,
      date,
      dimensions,
      details,
      website,
    });

    if (!validation.valid || !validation.normalized) {
      setStatusType('error');
      setStatusMessage(
        validation.error || 'Please complete all required fields (*) before submitting.'
      );
      return;
    }

    const normalized = validation.normalized;
    const payload = JSON.stringify(normalized);
    if (draft.current?.payload !== payload) {
      draft.current = { payload, key: crypto.randomUUID() };
    }
    const draftIdempotencyKey = draft.current.key;

    setSubmitting(true);
    setStatusType('idle');
    setStatusMessage('Sending enquiry to Aftab & Sons dispatch...');

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': draftIdempotencyKey,
        },
        body: JSON.stringify({ ...normalized, website }),
      });

      let data: Record<string, unknown> = {};
      try {
        data = (await res.json()) as Record<string, unknown>;
      } catch {
        data = {};
      }

      const referenceId =
        typeof data.referenceId === 'string' ? data.referenceId : formatReferenceId();
      const whatsappUrl =
        typeof data.whatsappUrl === 'string'
          ? data.whatsappUrl
          : buildWhatsAppQuoteUrl(referenceId, normalized);
      const mailtoUrl =
        typeof data.mailtoUrl === 'string'
          ? data.mailtoUrl
          : buildMailtoQuoteUrl(referenceId, normalized);
      const delivered = data.delivered === true;
      const deliveryMode = typeof data.deliveryMode === 'string' ? data.deliveryMode : undefined;

      if (res.ok && shouldClearQuoteForm({ delivered, deliveryMode })) {
        draft.current = null;
        setStatusType('dispatched');
        setStatusMessage(
          typeof data.message === 'string'
            ? data.message
            : `Enquiry ${referenceId} has been delivered to Aftab & Sons dispatch.`
        );
        setDispatchActions({
          referenceId,
          delivered: true,
          pickup: normalized.pickup,
          delivery: normalized.delivery,
          whatsappUrl,
          mailtoUrl,
          statusLabel: 'Delivered to Dispatch',
        });

        // Clear inputs ONLY after confirmed server-side delivery
        setName('');
        setEmail('');
        setPhone('');
        setUserSelectedService('');
        setPickup('');
        setDelivery('');
        setDate('');
        setDimensions('');
        setDetails('');
        setWebsite('');
        return;
      }

      // Unsuccessful / unconfigured / provider-rejected / uncertain / duplicate / rate-limited:
      // preserve every customer input verbatim
      setStatusType('error');
      setStatusMessage(
        typeof data.error === 'string'
          ? data.error
          : 'Your enquiry could not be delivered automatically. Your details are still filled in below — use WhatsApp, Email, or Phone to dispatch immediately.'
      );

      if (res.status !== 400 && res.status !== 413) {
        const statusLabel =
          deliveryMode === 'duplicate_blocked'
            ? 'Already Submitted · Direct Follow-Up Ready'
            : deliveryMode === 'submission_in_progress'
            ? 'Dispatch In Progress · Avoid Duplicate Send'
            : deliveryMode === 'delivery_uncertain' || deliveryMode === 'webhook_timeout'
            ? 'Delivery Unconfirmed · Verify Directly Below'
            : deliveryMode === 'provider_rejected'
            ? 'Provider Declined · Send Directly Below'
            : 'Not Sent Automatically · Send Directly Below';

        setDispatchActions({
          referenceId,
          delivered: false,
          pickup: normalized.pickup,
          delivery: normalized.delivery,
          whatsappUrl,
          mailtoUrl,
          statusLabel,
        });
      }
    } catch {
      // Network failure: preserve all customer inputs and offer instant direct escalation
      const fallbackRef = formatReferenceId();
      setStatusType('error');
      setStatusMessage(
        'Network error reaching dispatch server. Your form inputs have been preserved — retry or send directly via WhatsApp, Email, or +61 448 747 518.'
      );
      setDispatchActions({
        referenceId: fallbackRef,
        delivered: false,
        pickup: normalized.pickup,
        delivery: normalized.delivery,
        whatsappUrl: buildWhatsAppQuoteUrl(fallbackRef, normalized),
        mailtoUrl: buildMailtoQuoteUrl(fallbackRef, normalized),
        statusLabel: 'Connection Failed · Send Directly Below',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="quote"
      className={
        compactHeader
          ? 'py-12 lg:py-16 bg-surface'
          : 'py-20 lg:py-28 bg-surface border-t border-outline-variant'
      }
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left: Direct Contact */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:gap-10">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs text-accent tracking-[0.18em] uppercase">
              {sectionIndex}
            </span>
            <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-on-surface uppercase tracking-tight leading-[0.95] text-balance">
              Let&apos;s Move Your Freight
            </h2>
            <p className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed">
              Share your pickup suburb, destination, freight dimensions, and timing. Speak directly
              with Aftab &amp; Sons operations — no brokers or call centres.
            </p>
          </div>

          <div className="border-t border-outline-variant pt-6 flex flex-col gap-1">
            <span className="font-mono text-xs text-amber uppercase tracking-widest mb-2">
              Direct Dispatch Lines
            </span>

            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center justify-between gap-3 py-3.5 border-b border-outline-variant text-on-surface hover:text-accent transition-colors duration-200 min-h-[48px]"
            >
              <span className="inline-flex items-center gap-2.5 font-label text-sm font-semibold">
                <Phone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>Call Dispatch</span>
              </span>
              <span className="font-mono text-xs sm:text-sm tabular-nums whitespace-nowrap">
                {COMPANY_INFO.phoneDisplay}
              </span>
            </a>

            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 py-3.5 border-b border-outline-variant text-on-surface hover:text-accent transition-colors duration-200 min-h-[48px]"
            >
              <span className="inline-flex items-center gap-2.5 font-label text-sm font-semibold">
                <MessageSquare className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </span>
              <span className="font-mono text-xs sm:text-sm whitespace-nowrap">
                Message directly
              </span>
            </a>

            <a
              href={COMPANY_INFO.emailHref}
              className="flex items-center justify-between gap-3 py-3.5 text-on-surface hover:text-accent transition-colors duration-200 min-h-[48px]"
            >
              <span className="inline-flex items-center gap-2.5 font-label text-sm font-semibold shrink-0">
                <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>Email Dispatch</span>
              </span>
              <span className="font-mono text-xs sm:text-sm break-all text-right">
                {COMPANY_INFO.email}
              </span>
            </a>
          </div>
        </div>

        {/* Right: Validated Quote Form */}
        <div className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-sm p-5 sm:p-8 lg:p-10">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5" noValidate>
            {/* Hidden honeypot trap for automated spam bots */}
            <div className="sr-only" aria-hidden="true">
              <label>
                Website
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-on-surface-variant tracking-wide">
                Name *
              </span>
              <input
                type="text"
                name="name"
                required
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full bg-surface text-on-surface placeholder-outline border border-outline-variant focus:border-accent focus:outline-none rounded-sm px-4 py-3 text-sm min-h-[44px]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-on-surface-variant tracking-wide">
                Email *
              </span>
              <input
                type="email"
                name="email"
                required
                maxLength={160}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com.au"
                className="w-full bg-surface text-on-surface placeholder-outline border border-outline-variant focus:border-accent focus:outline-none rounded-sm px-4 py-3 text-sm min-h-[44px]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-on-surface-variant tracking-wide">
                Phone
              </span>
              <input
                type="tel"
                name="phone"
                maxLength={40}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+61 4XX XXX XXX"
                className="w-full bg-surface text-on-surface placeholder-outline border border-outline-variant focus:border-accent focus:outline-none rounded-sm px-4 py-3 text-sm min-h-[44px]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-on-surface-variant tracking-wide">
                Service *
              </span>
              <select
                name="service"
                required
                value={service}
                onChange={(e) => setUserSelectedService(e.target.value)}
                className="w-full bg-surface text-on-surface border border-outline-variant focus:border-accent focus:outline-none rounded-sm px-4 py-3 text-sm min-h-[44px]"
              >
                <option value="">Select a service</option>
                <option value="truck">Truck Transport</option>
                <option value="bdouble">B-Double Freight</option>
                <option value="local">Local Deliveries</option>
                <option value="interstate">Interstate Freight</option>
                <option value="other">Other / Not Sure</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-on-surface-variant tracking-wide">
                Pickup Suburb / Postcode *
              </span>
              <input
                type="text"
                name="pickup"
                required
                maxLength={160}
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="e.g. Truganina VIC 3029"
                className="w-full bg-surface text-on-surface placeholder-outline border border-outline-variant focus:border-accent focus:outline-none rounded-sm px-4 py-3 text-sm min-h-[44px]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-on-surface-variant tracking-wide">
                Delivery Suburb / Postcode *
              </span>
              <input
                type="text"
                name="delivery"
                required
                maxLength={160}
                value={delivery}
                onChange={(e) => setDelivery(e.target.value)}
                placeholder="e.g. Eastern Creek NSW 2766"
                className="w-full bg-surface text-on-surface placeholder-outline border border-outline-variant focus:border-accent focus:outline-none rounded-sm px-4 py-3 text-sm min-h-[44px]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-on-surface-variant tracking-wide">
                Preferred Pickup Date
              </span>
              <input
                type="date"
                name="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-surface text-on-surface border border-outline-variant focus:border-accent focus:outline-none rounded-sm px-4 py-3 text-sm min-h-[44px]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-on-surface-variant tracking-wide">
                Weight, Pallets / Dimensions
              </span>
              <input
                type="text"
                name="dimensions"
                maxLength={160}
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder="e.g. 22 pallets, 18 tonnes"
                className="w-full bg-surface text-on-surface placeholder-outline border border-outline-variant focus:border-accent focus:outline-none rounded-sm px-4 py-3 text-sm min-h-[44px]"
              />
            </label>

            <label className="md:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-on-surface-variant tracking-wide">
                Freight Details *
              </span>
              <textarea
                name="details"
                rows={3}
                required
                maxLength={2000}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Describe your cargo, loading dock access, and timing..."
                className="w-full bg-surface text-on-surface placeholder-outline border border-outline-variant focus:border-accent focus:outline-none rounded-sm px-4 py-3 text-sm"
              />
            </label>

            <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="flex items-start gap-2.5 min-h-[24px] max-w-lg" aria-live="polite">
                {statusType === 'error' && (
                  <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" aria-hidden="true" />
                )}
                {statusType === 'dispatched' && (
                  <CheckCircle2
                    className="w-4 h-4 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <span
                  data-testid="quote-status-message"
                  className={`font-mono text-xs leading-relaxed ${
                    statusType === 'error'
                      ? 'text-error'
                      : statusType === 'dispatched'
                      ? 'text-success'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {statusMessage}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-hover disabled:opacity-60 text-on-primary rounded-sm border border-primary transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[46px]"
              >
                <span className="font-label text-sm font-semibold uppercase tracking-wider">
                  {submitting ? 'Sending...' : 'Send Enquiry'}
                </span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* Direct Dispatch Escalation & Reference Panel (No localStorage PII retained) */}
          {dispatchActions && (
            <div
              data-testid="quote-intake-summary"
              className="mt-6 pt-5 border-t border-outline-variant flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="text-on-surface">
                  Reference{' '}
                  <strong className="text-accent tabular-nums">
                    {dispatchActions.referenceId}
                  </strong>{' '}
                  · {dispatchActions.pickup} → {dispatchActions.delivery}
                </span>
                <span
                  className={
                    dispatchActions.delivered ? 'text-success uppercase' : 'text-amber uppercase'
                  }
                >
                  {dispatchActions.statusLabel}
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={dispatchActions.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface border border-accent/60 hover:bg-surface-container text-accent rounded-sm font-mono text-xs uppercase tracking-wider transition-colors min-h-[44px]"
                >
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>

                <a
                  href={dispatchActions.mailtoUrl}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface border border-outline-variant hover:border-accent text-on-surface rounded-sm font-mono text-xs uppercase tracking-wider transition-colors min-h-[44px]"
                >
                  <Mail className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Open Pre-Filled Email</span>
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface border border-outline-variant hover:border-accent text-on-surface rounded-sm font-mono text-xs uppercase tracking-wider transition-colors tabular-nums min-h-[44px]"
                >
                  <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Call {COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
