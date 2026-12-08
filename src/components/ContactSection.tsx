import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_INFO, STUDIO_SERVICES } from '../data/studioData';
import {
  DIRECT_EMAIL_URL,
  DIRECT_WHATSAPP_URL,
  EnquiryFormErrors,
  EnquiryFormValues,
  buildFormMailtoUrl,
  buildFormWhatsAppUrl,
  validateEnquiryForm,
} from '../utils/enquiry';

const INITIAL_VALUES: EnquiryFormValues = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  description: '',
};

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [channel, setChannel] = useState<'whatsapp' | 'email'>('whatsapp');
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [submittedChannel, setSubmittedChannel] = useState<'whatsapp' | 'email' | null>(null);

  const handleFieldChange = (field: keyof EnquiryFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateEnquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setGeneratedUrl(null);
      return;
    }

    const url =
      channel === 'whatsapp' ? buildFormWhatsAppUrl(values) : buildFormMailtoUrl(values);

    setErrors({});
    setGeneratedUrl(url);
    setSubmittedChannel(channel);

    // Open target handler directly without popup-blocking fallback issues
    if (channel === 'email') {
      window.location.href = url;
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#FAF8F4] dark:bg-[#0D0D0C]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact Details & Direct Action Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A6F3B] dark:text-[#C6985C] mb-3">
              GET IN TOUCH
            </p>
            <h2 className="font-display font-semibold text-[#181715] dark:text-[#F5F2EC] text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] tracking-tight text-balance mb-5">
              Let&apos;s Design Something Extraordinary.
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#57524B] dark:text-[#ABA498] mb-8">
              Have a project in mind? Whether you need a floor plan, 3D visualization, interior design, or construction consultation, let&apos;s discuss your ideas.
            </p>

            <dl className="space-y-4 py-6 border-y border-[#E4DDD0] dark:border-[#2D2B27] mb-8">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-xs font-medium tracking-[0.14em] text-[#57524B] dark:text-[#ABA498]">
                  COMPANY
                </dt>
                <dd className="text-sm font-semibold text-[#181715] dark:text-[#F5F2EC]">
                  {STUDIO_INFO.companyDisplayName}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-xs font-medium tracking-[0.14em] text-[#57524B] dark:text-[#ABA498]">
                  OWNER
                </dt>
                <dd className="text-sm font-semibold text-[#181715] dark:text-[#F5F2EC]">
                  {STUDIO_INFO.owner}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-xs font-medium tracking-[0.14em] text-[#57524B] dark:text-[#ABA498]">
                  WHATSAPP
                </dt>
                <dd className="text-sm font-medium text-[#181715] dark:text-[#F5F2EC] tabular-nums">
                  {STUDIO_INFO.whatsappDisplay}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-xs font-medium tracking-[0.14em] text-[#57524B] dark:text-[#ABA498]">
                  EMAIL
                </dt>
                <dd className="text-sm font-medium text-[#181715] dark:text-[#F5F2EC]">
                  {STUDIO_INFO.email}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <a
                href={DIRECT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold rounded-lg bg-[#181715] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C] hover:bg-[#9A6F3B] dark:hover:bg-[#D8AE75] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={DIRECT_EMAIL_URL}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold rounded-lg border border-[#181715]/25 dark:border-[#F5F2EC]/25 text-[#181715] dark:text-[#F5F2EC] hover:bg-[#F2EDE4] dark:hover:bg-[#1D1C1A] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C]"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Email Us</span>
              </a>
            </div>
          </motion.div>

          {/* Project Enquiry Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 p-6 sm:p-9 rounded-2xl border border-[#E4DDD0] dark:border-[#2D2B27] bg-white dark:bg-[#141413]"
          >
            <div className="mb-7">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#181715] dark:text-[#F5F2EC]">
                Project Enquiry Form
              </h3>
              <p className="text-sm text-[#57524B] dark:text-[#ABA498] mt-1.5">
                Fill in your project requirements below to prepare a structured enquiry for WhatsApp or Email.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-full-name"
                    className="block text-xs font-semibold tracking-wide text-[#181715] dark:text-[#F5F2EC] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="enquiry-full-name"
                    name="fullName"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#1D1C1A] text-[#181715] dark:text-[#F5F2EC] placeholder:text-[#57524B]/60 dark:placeholder:text-[#ABA498]/60 focus:outline-none focus:ring-2 focus:ring-[#9A6F3B] dark:focus:ring-[#C6985C]"
                  />
                  {errors.fullName && (
                    <p id="error-full-name" className="text-xs text-red-700 dark:text-red-400 mt-1.5">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-semibold tracking-wide text-[#181715] dark:text-[#F5F2EC] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#1D1C1A] text-[#181715] dark:text-[#F5F2EC] placeholder:text-[#57524B]/60 dark:placeholder:text-[#ABA498]/60 focus:outline-none focus:ring-2 focus:ring-[#9A6F3B] dark:focus:ring-[#C6985C]"
                  />
                  {errors.email && (
                    <p id="error-email" className="text-xs text-red-700 dark:text-red-400 mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold tracking-wide text-[#181715] dark:text-[#F5F2EC] mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#1D1C1A] text-[#181715] dark:text-[#F5F2EC] placeholder:text-[#57524B]/60 dark:placeholder:text-[#ABA498]/60 focus:outline-none focus:ring-2 focus:ring-[#9A6F3B] dark:focus:ring-[#C6985C]"
                  />
                  {errors.phone && (
                    <p id="error-phone" className="text-xs text-red-700 dark:text-red-400 mt-1.5">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-semibold tracking-wide text-[#181715] dark:text-[#F5F2EC] mb-2"
                  >
                    Select Service
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    required
                    value={values.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'error-service' : undefined}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#1D1C1A] text-[#181715] dark:text-[#F5F2EC] focus:outline-none focus:ring-2 focus:ring-[#9A6F3B] dark:focus:ring-[#C6985C]"
                  >
                    <option value="">Choose an architectural service</option>
                    {STUDIO_SERVICES.map((svc) => (
                      <option key={svc.number} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="General Architectural Consultation">
                      General Architectural Consultation
                    </option>
                  </select>
                  {errors.service && (
                    <p id="error-service" className="text-xs text-red-700 dark:text-red-400 mt-1.5">
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-description"
                  className="block text-xs font-semibold tracking-wide text-[#181715] dark:text-[#F5F2EC] mb-2"
                >
                  Project Description
                </label>
                <textarea
                  id="enquiry-description"
                  name="description"
                  rows={4}
                  required
                  value={values.description}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  placeholder="Share plot dimensions, building type, location, or specific design goals..."
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'error-description' : undefined}
                  className="w-full px-4 py-3 text-sm rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#1D1C1A] text-[#181715] dark:text-[#F5F2EC] placeholder:text-[#57524B]/60 dark:placeholder:text-[#ABA498]/60 focus:outline-none focus:ring-2 focus:ring-[#9A6F3B] dark:focus:ring-[#C6985C] resize-y"
                />
                {errors.description && (
                  <p id="error-description" className="text-xs text-red-700 dark:text-red-400 mt-1.5">
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div role="group" aria-label="Choose enquiry delivery method" className="inline-flex items-center gap-1 p-1 rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#1D1C1A] self-start">
                  <button
                    type="button"
                    onClick={() => setChannel('whatsapp')}
                    aria-pressed={channel === 'whatsapp'}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      channel === 'whatsapp'
                        ? 'bg-[#181715] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C]'
                        : 'text-[#57524B] dark:text-[#ABA498] hover:text-[#181715] dark:hover:text-[#F5F2EC]'
                    }`}
                  >
                    Via WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('email')}
                    aria-pressed={channel === 'email'}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      channel === 'email'
                        ? 'bg-[#181715] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C]'
                        : 'text-[#57524B] dark:text-[#ABA498] hover:text-[#181715] dark:hover:text-[#F5F2EC]'
                    }`}
                  >
                    Via Email
                  </button>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#9A6F3B] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C] hover:bg-[#7D582C] dark:hover:bg-[#D8AE75] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Enquiry</span>
                </button>
              </div>

              {generatedUrl && submittedChannel && (
                <div
                  role="status"
                  className="mt-5 p-4 sm:p-5 rounded-xl border border-[#9A6F3B]/40 dark:border-[#C6985C]/40 bg-[#F2EDE4] dark:bg-[#1D1C1A] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#9A6F3B] dark:text-[#C6985C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#181715] dark:text-[#F5F2EC]">
                        Enquiry Prepared for {submittedChannel === 'whatsapp' ? 'WhatsApp' : 'Email'}
                      </p>
                      <p className="text-xs text-[#57524B] dark:text-[#ABA498] mt-1">
                        Your project summary is ready. Click the button to send it directly to S. Tarak.
                      </p>
                    </div>
                  </div>

                  <a
                    href={generatedUrl}
                    target={submittedChannel === 'whatsapp' ? '_blank' : undefined}
                    rel={submittedChannel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#181715] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                  >
                    <span>
                      {submittedChannel === 'whatsapp' ? 'Open in WhatsApp' : 'Open Email App'}
                    </span>
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
