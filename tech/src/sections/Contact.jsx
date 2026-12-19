import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, MapPin, Globe } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PrimaryButton, WhatsAppIcon } from '../components/ui/Buttons';
import { SITE, getWhatsAppUrl } from '../content/site';
import { EASE_CALM } from '../animations/variants';

const INITIAL_DEALER = {
  name: '',
  dealership: '',
  country: '',
  phone: '',
  stockSize: '20 to 50',
  message: '',
};

const INITIAL_PROJECT = {
  name: '',
  email: '',
  service: 'Web Development',
  message: '',
};

export default function Contact() {
  const [path, setPath] = useState('dealer');
  const [dealerForm, setDealerForm] = useState(INITIAL_DEALER);
  const [projectForm, setProjectForm] = useState(INITIAL_PROJECT);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    const payload =
      path === 'dealer'
        ? {
            from_name: dealerForm.name,
            email_id: dealerForm.phone,
            service: `Dealership Management System (${dealerForm.stockSize} cars)`,
            message: `Dealership: ${dealerForm.dealership}\nCountry: ${dealerForm.country}\nPhone/WhatsApp: ${dealerForm.phone}\nCars in stock: ${dealerForm.stockSize}\n\n${dealerForm.message}`,
          }
        : {
            from_name: projectForm.name,
            email_id: projectForm.email,
            service: projectForm.service,
            message: projectForm.message,
          };

    try {
      await emailjs.send(SITE.emailjs.serviceId, SITE.emailjs.templateId, payload, {
        publicKey: SITE.emailjs.publicKey,
      });
      setSuccess(true);
      setDealerForm(INITIAL_DEALER);
      setProjectForm(INITIAL_PROJECT);
    } catch (err) {
      console.error('Contact form failed:', err);
      setErrorMsg('Could not send right now. Please message us on WhatsApp or try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-white border border-[#E3E6EA] text-[15px] text-[#0E1217] placeholder-[#626B78]/65 outline-none transition-[border-color,box-shadow] focus:border-[#1F6F8B] focus:shadow-[0_0_0_3px_rgba(31,111,139,0.2)]';
  const labelClass = 'block text-xs font-semibold text-[#353C47] mb-1.5';

  return (
    <section
      id="contact"
      className="bg-[#0D1014] text-[#F2F4F7] py-16 md:py-[88px] lg:py-[112px]"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Dark Info Column */}
        <div className="lg:col-span-5">
          <SectionHeader
            tone="dark"
            label="Get In Touch"
            title={
              <>
                Let&apos;s simplify your{' '}
                <span className="text-[#D7263D]">dealership.</span>
              </>
            }
            lead="Tell us about your dealership or project. We reply within one business day, in your time zone."
            className="mb-8"
          />

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-[15px] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Message us on WhatsApp
          </a>

          <div className="mt-10 pt-8 border-t border-[#20252D] space-y-4 text-[15px] text-[#B7BEC9]">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#4FA6C4] shrink-0" strokeWidth={1.5} />
              <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">
                {SITE.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#4FA6C4] shrink-0" strokeWidth={1.5} />
              <span>{SITE.office}</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-[#4FA6C4] shrink-0" strokeWidth={1.5} />
              <span>{SITE.serviceArea}</span>
            </div>
          </div>
        </div>

        {/* Right High-Contrast White Form Card */}
        <div
          className="lg:col-span-7 bg-white text-[#0E1217] rounded-[24px] p-6 sm:p-9"
          style={{ boxShadow: 'var(--shadow-float)' }}
        >
          {success ? (
            <div className="py-12 text-center">
              <div className="w-14 h-14 rounded-full bg-[#EAF7EE] text-[#16A34A] flex items-center justify-center mx-auto mb-5">
                <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
                  <motion.path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, ease: EASE_CALM }}
                  />
                </svg>
              </div>
              <h3 className="font-display font-bold text-2xl text-[#0E1217]">
                Thanks, we&apos;ll be in touch shortly.
              </h3>
              <p className="text-[15px] text-[#626B78] mt-2">
                We reply within one business day in your time zone.
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="mt-6 text-sm font-semibold text-[#1F6F8B] hover:underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              <div
                role="tablist"
                aria-label="Inquiry type"
                className="grid grid-cols-1 sm:grid-cols-2 gap-1 p-1 rounded-xl bg-[#F3F4F6] border border-[#E3E6EA] mb-6"
              >
                {[
                  { id: 'dealer', label: 'I run a dealership' },
                  { id: 'project', label: 'I need a website or app' },
                ].map((tab) => {
                  const active = path === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setPath(tab.id);
                        setErrorMsg('');
                      }}
                      className={`py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0E1217] text-white'
                          : 'text-[#626B78] hover:text-[#0E1217]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit}>
                <AnimatePresence mode="wait">
                  {path === 'dealer' ? (
                    <motion.div
                      key="dealer"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease: EASE_CALM }}
                      className="space-y-4"
                    >
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="d-name" className={labelClass}>Name *</label>
                          <input
                            id="d-name"
                            type="text"
                            required
                            placeholder="Daniel Brooks"
                            value={dealerForm.name}
                            onChange={(e) => setDealerForm({ ...dealerForm, name: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="d-dealer" className={labelClass}>Dealership name *</label>
                          <input
                            id="d-dealer"
                            type="text"
                            required
                            placeholder="Brooks Auto Imports"
                            value={dealerForm.dealership}
                            onChange={(e) => setDealerForm({ ...dealerForm, dealership: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="d-country" className={labelClass}>Country *</label>
                          <input
                            id="d-country"
                            type="text"
                            required
                            placeholder="Jamaica"
                            value={dealerForm.country}
                            onChange={(e) => setDealerForm({ ...dealerForm, country: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="d-phone" className={labelClass}>Phone / WhatsApp *</label>
                          <input
                            id="d-phone"
                            type="tel"
                            required
                            placeholder="+1 876 555 0142"
                            value={dealerForm.phone}
                            onChange={(e) => setDealerForm({ ...dealerForm, phone: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="d-stock" className={labelClass}>Cars usually in stock</label>
                        <select
                          id="d-stock"
                          value={dealerForm.stockSize}
                          onChange={(e) => setDealerForm({ ...dealerForm, stockSize: e.target.value })}
                          className={inputClass}
                        >
                          <option value="Under 20">Under 20</option>
                          <option value="20 to 50">20 to 50</option>
                          <option value="50 to 100">50 to 100</option>
                          <option value="100+">100+</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="d-msg" className={labelClass}>Message</label>
                        <textarea
                          id="d-msg"
                          rows={3}
                          placeholder="What would you like to simplify first?"
                          value={dealerForm.message}
                          onChange={(e) => setDealerForm({ ...dealerForm, message: e.target.value })}
                          className={`${inputClass} resize-none`}
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="project"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease: EASE_CALM }}
                      className="space-y-4"
                    >
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="p-name" className={labelClass}>Name *</label>
                          <input
                            id="p-name"
                            type="text"
                            required
                            placeholder="Maria Lopez"
                            value={projectForm.name}
                            onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="p-email" className={labelClass}>Email *</label>
                          <input
                            id="p-email"
                            type="email"
                            required
                            placeholder="maria@company.com"
                            value={projectForm.email}
                            onChange={(e) => setProjectForm({ ...projectForm, email: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="p-service" className={labelClass}>Service</label>
                        <select
                          id="p-service"
                          value={projectForm.service}
                          onChange={(e) => setProjectForm({ ...projectForm, service: e.target.value })}
                          className={inputClass}
                        >
                          <option value="Web Development">Web Development</option>
                          <option value="Mobile App">Mobile App</option>
                          <option value="Brand and UI Design">Brand and UI Design</option>
                          <option value="Digital Marketing">Digital Marketing</option>
                          <option value="Dealership Management System">Dealership Management System</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="p-details" className={labelClass}>Project details *</label>
                        <textarea
                          id="p-details"
                          rows={4}
                          required
                          placeholder="Tell us about your website, app or brand..."
                          value={projectForm.message}
                          onChange={(e) => setProjectForm({ ...projectForm, message: e.target.value })}
                          className={`${inputClass} resize-none`}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {errorMsg && (
                  <p className="text-sm text-[#D7263D] mt-4 font-medium">{errorMsg}</p>
                )}

                <div className="mt-6">
                  <PrimaryButton type="submit" disabled={submitting} size="lg" className="w-full">
                    {submitting
                      ? 'Sending...'
                      : path === 'dealer'
                      ? 'Book my free demo'
                      : 'Submit project request'}
                  </PrimaryButton>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
