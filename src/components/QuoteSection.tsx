import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { EMAIL_ADDRESS, PHONE_DISPLAY, buildWhatsAppUrl } from '../data/catalog';

interface QuoteSectionProps {
  preselectedService?: string;
}

const SERVICE_TYPES = [
  'Commercial Contract Cleaning',
  'Bulk 5L / 25L Chemical Supply',
  'Public-Sector / Tender Inquiry',
  'Distributor Starter Pack (R750)',
];

export function QuoteSection({ preselectedService }: QuoteSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(
    preselectedService || SERVICE_TYPES[0]
  );
  const [siteDetails, setSiteDetails] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
      setSubmittedRef(null);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please complete your name, email address, and phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const refCode = `BWGL-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setSiteDetails('');
  };

  return (
    <section
      id="quote-cta"
      aria-labelledby="quote-heading"
      className="max-w-7xl mx-auto w-full px-4 sm:px-8"
    >
      <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: Response Guarantee & Contact */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <p className="font-label text-xs font-semibold text-light-primary">
              B2B &amp; Bulk Quotes · Heidelberg, Gauteng
            </p>
            <h2
              id="quote-heading"
              className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-slate-heading [text-wrap:balance]"
            >
              Request a Site Walk or Custom Supply Quote
            </h2>
            <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
              Whether you manage a 14-floor office block, lodge, retail group, or public facility, our operations team prepares an SLA-backed cleaning proposal and unit-cost comparison.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
            <div className="flex items-center gap-3 text-sm text-light-on-surface-variant">
              <Clock className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <span>Quotes answered within 4 business hours (Mon–Fri 08:00–17:00)</span>
            </div>
            <a
              href="tel:0823076510"
              className="flex items-center gap-3 text-sm font-semibold text-light-primary hover:underline"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{PHONE_DISPLAY}</span>
            </a>
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="flex items-center gap-3 text-sm font-medium text-slate-heading hover:text-light-primary hover:underline"
            >
              <Mail className="w-4 h-4 shrink-0 text-light-primary" aria-hidden="true" />
              <span>{EMAIL_ADDRESS}</span>
            </a>
          </div>
        </div>

        {/* Right: Validated Lead Form */}
        <div className="lg:col-span-7">
          {submittedRef ? (
            <div className="h-full p-6 sm:p-8 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-center gap-4">
              <div className="flex items-center gap-3 text-light-primary">
                <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-title text-lg font-semibold text-slate-heading">
                    Quote Request Received
                  </h3>
                  <p className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                    Reference: {submittedRef}
                  </p>
                </div>
              </div>
              <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                Thank you, <strong className="text-slate-heading">{name}</strong>. Our team will respond to <strong className="text-slate-heading">{email}</strong> regarding <strong className="text-slate-heading">{serviceType}</strong> within 4 business hours.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hi BWGL Group, following up on quote ${submittedRef} for ${serviceType} (${company || name}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-whatsapp-green text-on-whatsapp font-label text-sm font-semibold hover:opacity-95 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-slate-heading font-label text-sm font-semibold hover:bg-light-surface-container transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="quote-name" className="font-label text-xs font-semibold text-slate-heading">
                  Full Name *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Thabo Mokoena"
                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="quote-company" className="font-label text-xs font-semibold text-slate-heading">
                  Company / Facility
                </label>
                <input
                  id="quote-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Sandton Corporate Park"
                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="quote-email" className="font-label text-xs font-semibold text-slate-heading">
                  Email Address *
                </label>
                <input
                  id="quote-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="procurement@company.co.za"
                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="quote-phone" className="font-label text-xs font-semibold text-slate-heading">
                  Phone / WhatsApp *
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="082 000 0000"
                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface font-mono tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="quote-service" className="font-label text-xs font-semibold text-slate-heading">
                  Service or Product Interest
                </label>
                <select
                  id="quote-service"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                >
                  {SERVICE_TYPES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="quote-details" className="font-label text-xs font-semibold text-slate-heading">
                  Site Size, Location or Monthly Volume
                </label>
                <textarea
                  id="quote-details"
                  rows={3}
                  value={siteDetails}
                  onChange={(e) => setSiteDetails(e.target.value)}
                  placeholder="e.g. 2 floors in Heidelberg, weekly cleaning + 10x 5L BoniClean refills per month"
                  className="px-3.5 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p className="sm:col-span-2 font-body text-xs text-light-error" role="alert">
                  {error}
                </p>
              )}

              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-botanical-teal transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  Request Quote
                </button>
                <span className="font-body text-xs text-light-on-surface-variant">
                  No obligation · Transparent itemized pricing
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
