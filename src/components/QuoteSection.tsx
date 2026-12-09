import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Trash2,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  BUSINESS_INFO,
  CONTACT_METHODS,
  SERVICE_OPTIONS,
  type ServiceOption,
} from '../data/ryaffanData';
import {
  buildWhatsAppUrl,
  formatQuotationWhatsAppMessage,
} from '../utils/whatsapp';

interface UploadedPhoto {
  id: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  contentBase64: string;
  previewUrl: string;
}

interface QuoteSectionProps {
  selectedService: ServiceOption;
  selectionTimestamp: number;
  onServiceChange: (service: ServiceOption) => void;
}

const MAX_PHOTOS = 3;
const MAX_SINGLE_FILE_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_EXTENSIONS = /\.(jpe?g|png|webp)$/i;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

export function QuoteSection({
  selectedService,
  selectionTimestamp,
  onServiceChange,
}: QuoteSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceOption>(selectedService);
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState<string>('Not sure yet');
  const [preferredContact, setPreferredContact] =
    useState<string>('Either is fine');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [honeypot, setHoneypot] = useState('');

  const [photoError, setPhotoError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [whatsappOpened, setWhatsappOpened] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setService(selectedService);
    if (selectionTimestamp > 0) {
      setSubmitSuccess(false);
      setSubmitError(null);
    }
  }, [selectedService, selectionTimestamp]);

  const handlePhotoSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    if (photos.length + files.length > MAX_PHOTOS) {
      setPhotoError(`You can attach up to ${MAX_PHOTOS} photos per request.`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const added: UploadedPhoto[] = [];
    for (const file of files) {
      if (
        !ALLOWED_MIME_TYPES.has(file.type.toLowerCase()) ||
        !ALLOWED_EXTENSIONS.test(file.name)
      ) {
        setPhotoError(
          `Unsupported file "${file.name}". Please upload JPG, PNG, or WebP photos only.`
        );
        continue;
      }

      if (file.size > MAX_SINGLE_FILE_BYTES) {
        setPhotoError(
          `Photo "${file.name}" exceeds the 2 MB limit per image.`
        );
        continue;
      }

      try {
        const dataUrl = await readFileAsBase64(file);
        added.push({
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          filename: file.name,
          mimeType: file.type.toLowerCase(),
          sizeBytes: file.size,
          contentBase64: dataUrl,
          previewUrl: dataUrl,
        });
      } catch {
        setPhotoError(`Could not read "${file.name}". Please try another photo.`);
      }
    }

    if (added.length > 0) {
      setPhotos((prev) => [...prev, ...added]);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((item) => item.id !== id));
    setPhotoError(null);
  };

  const validateFields = (): string | null => {
    if (fullName.trim().length < 2) {
      return 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,35}$/.test(phone.trim())) {
      return 'Please enter a valid WhatsApp or phone number.';
    }
    if (location.trim().length < 2) {
      return 'Please enter your project location or suburb.';
    }
    if (description.trim().length < 10) {
      return 'Please provide a brief description of what needs fixing, improving, or building (at least 10 characters).';
    }
    return null;
  };

  const handleSubmitEmail = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);
    setWhatsappOpened(false);

    const validationError = validateFields();
    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'quotation',
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          location: location.trim(),
          description: description.trim(),
          budget,
          preferredContact,
          website: honeypot,
          attachments: photos.map((p) => ({
            filename: p.filename,
            mimeType: p.mimeType,
            contentBase64: p.contentBase64,
          })),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setSubmitError(
          data?.error ||
            'We could not send your quotation email right now. Please try again or use the WhatsApp option below.'
        );
        return;
      }

      setSubmitSuccess(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setLocation('');
      setDescription('');
      setBudget('Not sure yet');
      setPreferredContact('Either is fine');
      setPhotos([]);
    } catch {
      setSubmitError(
        'Network error while sending your quotation request. Please check your connection or use WhatsApp below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    formatQuotationWhatsAppMessage({
      fullName,
      email,
      phone,
      service,
      location,
      budget,
      preferredContact,
      description,
      photoCount: photos.length,
    })
  );

  return (
    <section id="quote" className="bg-[#EDF3F8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Context & Guidance */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#245A91] uppercase">
              Quotation Request
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#102B46] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              LET&apos;S TALK ABOUT YOUR PROJECT
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#252D36]/85">
              Tell us what needs fixing, improving or building. Send us a few
              details and we&apos;ll get back to you.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#D6E0EB] pt-7">
              <div>
                <h3 className="font-display text-sm font-bold text-[#102B46]">
                  1. Share your project details
                </h3>
                <p className="mt-1 text-sm text-[#252D36]/80">
                  Explain what needs repairing or improving and optionally attach
                  up to 3 photos so we can understand the scope clearly.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#102B46]">
                  2. Scope review &amp; response
                </h3>
                <p className="mt-1 text-sm text-[#252D36]/80">
                  We review your enquiry and reach out via your preferred
                  channel to discuss the work and quotation.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#102B46]">
                  3. Direct contact details
                </h3>
                <div className="mt-2 space-y-2 text-sm">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="flex items-center gap-2.5 font-medium text-[#102B46] hover:text-[#245A91]"
                  >
                    <Mail className="h-4 w-4 text-[#D6AC52]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.email}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 font-medium text-[#102B46] hover:text-[#245A91]"
                  >
                    <Phone className="h-4 w-4 text-[#D6AC52]" aria-hidden="true" />
                    <span>WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quotation Form */}
          <div className="lg:col-span-8">
            <div className="rounded-lg border border-[#D6E0EB] bg-white p-6 shadow-sm sm:p-8 lg:p-10">
              {submitSuccess && (
                <div
                  role="status"
                  className="mb-8 rounded-lg border border-[#245A91]/25 bg-[#EDF3F8] p-5 text-[#102B46]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#245A91]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#102B46]">
                        THANK YOU FOR CONTACTING RYAFFAN!
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#252D36]">
                        Your quotation request has been received. We&apos;ll
                        review your project details and get back to you as soon
                        as possible.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-900"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                      aria-hidden="true"
                    />
                    <div className="text-sm leading-relaxed">
                      <p className="font-semibold">Unable to send email</p>
                      <p className="mt-1">{submitError}</p>
                    </div>
                  </div>
                </div>
              )}

              {whatsappOpened && (
                <div
                  role="status"
                  className="mb-6 rounded-lg border border-[#D6AC52]/60 bg-[#D6AC52]/10 p-4 text-[#102B46]"
                >
                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#102B46]"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed">
                      WhatsApp has been opened in a new tab with your project
                      details prefilled. Please review your message and press{' '}
                      <strong>Send</strong> inside WhatsApp to deliver it to
                      RYAFFAN.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmitEmail} noValidate className="space-y-6">
                {/* Honeypot field hidden from human visitors */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="quote-website">Website</label>
                  <input
                    id="quote-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-fullName"
                      className="block text-sm font-semibold text-[#102B46]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="quote-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Thabo Mokoena"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#252D36] placeholder:text-slate-400 transition-colors focus:border-[#245A91] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-semibold text-[#102B46]"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#252D36] placeholder:text-slate-400 transition-colors focus:border-[#245A91] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-semibold text-[#102B46]"
                    >
                      WhatsApp or Phone Number{' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="e.g. 073 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#252D36] placeholder:text-slate-400 transition-colors focus:border-[#245A91] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-sm font-semibold text-[#102B46]"
                    >
                      Type of Service Required{' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="quote-service"
                      name="service"
                      value={service}
                      onChange={(e) => {
                        const val = e.target.value as ServiceOption;
                        setService(val);
                        onServiceChange(val);
                      }}
                      className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#252D36] transition-colors focus:border-[#245A91] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-sm font-semibold text-[#102B46]"
                    >
                      Project Location or Suburb{' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-location"
                      name="location"
                      type="text"
                      required
                      placeholder="e.g. Sandton / Northern Suburbs"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#252D36] placeholder:text-slate-400 transition-colors focus:border-[#245A91] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-budget"
                      className="block text-sm font-semibold text-[#102B46]"
                    >
                      Estimated Budget{' '}
                      <span className="font-normal text-slate-500">
                        (Optional)
                      </span>
                    </label>
                    <select
                      id="quote-budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#252D36] transition-colors focus:border-[#245A91] focus:outline-none"
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-description"
                    className="block text-sm font-semibold text-[#102B46]"
                  >
                    Description of the Problem or Project{' '}
                    <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="quote-description"
                    name="description"
                    required
                    rows={5}
                    placeholder="Describe what needs fixing, what you want built, or what improvements you'd like to make to your home. Include as much detail as possible."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#252D36] placeholder:text-slate-400 transition-colors focus:border-[#245A91] focus:outline-none"
                  />
                </div>

                {/* Preferred Contact Method */}
                <fieldset>
                  <legend className="block text-sm font-semibold text-[#102B46]">
                    Preferred Contact Method
                  </legend>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {CONTACT_METHODS.map((method) => {
                      const active = preferredContact === method;
                      return (
                        <label
                          key={method}
                          className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                            active
                              ? 'border-[#102B46] bg-[#102B46] text-white'
                              : 'border-[#CBD5E1] bg-white text-[#252D36] hover:bg-[#EDF3F8]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="preferredContact"
                            value={method}
                            checked={active}
                            onChange={() => setPreferredContact(method)}
                            className="sr-only"
                          />
                          <span>{method}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Optional Photo Attachment */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="quote-photos"
                      className="block text-sm font-semibold text-[#102B46]"
                    >
                      Attach Photos{' '}
                      <span className="font-normal text-slate-500">
                        (Optional · up to 3 JPG/PNG/WebP images, max 2 MB each)
                      </span>
                    </label>
                  </div>

                  <div className="mt-2">
                    <label
                      htmlFor="quote-photos"
                      className="flex cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-4 py-5 text-center transition-colors hover:border-[#245A91] hover:bg-[#EDF3F8]/60"
                    >
                      <ImagePlus
                        className="h-6 w-6 text-[#245A91]"
                        aria-hidden="true"
                      />
                      <span className="mt-2 text-sm font-medium text-[#102B46]">
                        Click to upload photos of the damage or project area
                      </span>
                      <span className="mt-0.5 text-xs text-slate-500">
                        Photos are included directly in your quotation email
                      </span>
                      <input
                        ref={fileInputRef}
                        id="quote-photos"
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handlePhotoSelect}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  {photoError && (
                    <p
                      role="alert"
                      className="mt-2 text-xs font-medium text-red-700"
                    >
                      {photoError}
                    </p>
                  )}

                  {photos.length > 0 && (
                    <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {photos.map((photo) => (
                        <li
                          key={photo.id}
                          className="flex items-center gap-3 rounded-md border border-[#D6E0EB] bg-[#F8FAFC] p-2"
                        >
                          <img
                            src={photo.previewUrl}
                            alt={`Preview of ${photo.filename}`}
                            className="h-12 w-12 shrink-0 rounded object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-medium text-[#102B46]">
                              {photo.filename}
                            </p>
                            <p className="text-[11px] text-slate-500 tabular-nums">
                              {formatBytes(photo.sizeBytes)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removePhoto(photo.id)}
                            aria-label={`Remove ${photo.filename}`}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-slate-500 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md bg-[#D6AC52] px-6 py-3 text-sm font-bold tracking-wide text-[#102B46] transition-all duration-150 hover:bg-[#c59a40] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>SENDING REQUEST...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>SUBMIT QUOTATION REQUEST</span>
                      </>
                    )}
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setWhatsappOpened(true);
                      setSubmitError(null);
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#102B46] bg-white px-5 py-3 text-sm font-bold tracking-wide text-[#102B46] whitespace-nowrap transition-colors hover:bg-[#102B46] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>SEND YOUR REQUEST VIA WHATSAPP</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
