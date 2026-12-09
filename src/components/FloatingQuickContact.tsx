import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  MessageSquare,
  X,
} from 'lucide-react';
import { SERVICE_OPTIONS, type ServiceOption } from '../data/ryaffanData';
import {
  buildWhatsAppUrl,
  formatQuickContactWhatsAppMessage,
} from '../utils/whatsapp';

export function FloatingQuickContact() {
  const [panelOpen, setPanelOpen] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceOption>('General home repairs');
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && panelOpen) {
        setPanelOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [panelOpen]);

  const validateQuickForm = (): string | null => {
    if (fullName.trim().length < 2) {
      return 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      return 'Please enter your valid email address before submitting.';
    }
    if (description.trim().length < 5) {
      return 'Please tell us briefly how we can help.';
    }
    return null;
  };

  const handleQuickEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setWhatsappNotice(false);

    const validationError = validateQuickForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSending(true);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'quick',
          fullName: fullName.trim(),
          email: email.trim(),
          service,
          description: description.trim(),
          website: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setError(
          data?.error ||
            'Could not send email right now. Please try WhatsApp below.'
        );
        return;
      }

      setSuccess(true);
      setFullName('');
      setEmail('');
      setDescription('');
    } catch {
      setError('Network error. Please try again or use WhatsApp below.');
    } finally {
      setSending(false);
    }
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    formatQuickContactWhatsAppMessage({
      fullName,
      email,
      service,
      description,
    })
  );

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {/* Compact Quick Contact Panel */}
      {panelOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="quick-contact-title"
          className="w-[calc(100vw-2rem)] max-w-[360px] max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-lg border border-[#D6E0EB] bg-white shadow-xl transition-all duration-200"
        >
          <div className="flex items-center justify-between border-b border-[#D6AC52]/40 bg-[#102B46] px-4 py-3.5 text-white">
            <div>
              <h2
                id="quick-contact-title"
                className="font-display text-sm font-bold tracking-wide"
              >
                HOW CAN WE HELP?
              </h2>
              <p className="text-xs text-[#EDF3F8]/80">
                Quick message to RYAFFAN
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Close quick contact panel"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleQuickEmailSubmit} noValidate className="space-y-3.5 p-4">
            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="quick-website">Website</label>
              <input
                id="quick-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {success && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-md border border-[#245A91]/25 bg-[#EDF3F8] p-3 text-xs text-[#102B46]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#245A91]"
                  aria-hidden="true"
                />
                <span>
                  Thank you! Your message has been emailed to RYAFFAN.
                </span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-900"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                  aria-hidden="true"
                />
                <span>{error}</span>
              </div>
            )}

            {whatsappNotice && (
              <div
                role="status"
                className="rounded-md border border-[#D6AC52]/60 bg-[#D6AC52]/10 p-3 text-xs text-[#102B46]"
              >
                WhatsApp opened with your details. Please review and press Send
                in WhatsApp.
              </div>
            )}

            <div>
              <label
                htmlFor="quick-name"
                className="block text-xs font-semibold text-[#102B46]"
              >
                Your Name <span className="text-red-600">*</span>
              </label>
              <input
                id="quick-name"
                type="text"
                required
                placeholder="Your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#252D36] placeholder:text-slate-400 focus:border-[#245A91] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="quick-email"
                className="block text-xs font-semibold text-[#102B46]"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="quick-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#252D36] placeholder:text-slate-400 focus:border-[#245A91] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="quick-service"
                className="block text-xs font-semibold text-[#102B46]"
              >
                Service or Problem
              </label>
              <select
                id="quick-service"
                value={service}
                onChange={(e) => setService(e.target.value as ServiceOption)}
                className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#252D36] focus:border-[#245A91] focus:outline-none"
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="quick-message"
                className="block text-xs font-semibold text-[#102B46]"
              >
                Message <span className="text-red-600">*</span>
              </label>
              <textarea
                id="quick-message"
                rows={3}
                required
                placeholder="Tell us what is wrong with your home or what project you have in mind..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm text-[#252D36] placeholder:text-slate-400 focus:border-[#245A91] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-md bg-[#D6AC52] px-4 py-2 text-xs font-bold tracking-wide text-[#102B46] transition-colors hover:bg-[#c59a40] disabled:opacity-70 cursor-pointer"
              >
                {sending ? (
                  <>
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin"
                      aria-hidden="true"
                    />
                    <span>SENDING...</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>SEND VIA EMAIL</span>
                  </>
                )}
              </button>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  const validationError = validateQuickForm();
                  if (validationError) {
                    e.preventDefault();
                    setError(validationError);
                    setWhatsappNotice(false);
                    return;
                  }
                  setError(null);
                  setWhatsappNotice(true);
                }}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-md border border-[#102B46] bg-white px-4 py-2 text-xs font-bold tracking-wide text-[#102B46] transition-colors hover:bg-[#102B46] hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>SEND VIA WHATSAPP</span>
              </a>
            </div>
          </form>
        </div>
      )}

      {/* Bottom-Right Floating Action Controls */}
      <div className="flex items-center gap-2">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with RYAFFAN on WhatsApp"
          title="Chat on WhatsApp"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D6AC52]/60 bg-[#102B46] text-[#D6AC52] shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#245A91] hover:text-white"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setPanelOpen((prev) => !prev)}
          aria-expanded={panelOpen}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D6AC52] bg-[#102B46] px-4 text-xs font-bold tracking-wide text-white shadow-lg transition-all duration-150 hover:bg-[#245A91] cursor-pointer"
        >
          <MessageSquare className="h-4 w-4 text-[#D6AC52]" aria-hidden="true" />
          <span className="whitespace-nowrap">
            {panelOpen ? 'Close' : 'Quick Contact'}
          </span>
        </button>
      </div>
    </div>
  );
}
