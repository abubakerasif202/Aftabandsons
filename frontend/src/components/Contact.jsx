import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, Loader2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { IMAGES, SERVICE_OPTIONS, SITE } from "../constants/site";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const initialForm = { name: "", email: "", phone: "", service: "", message: "", botcheck: "", pickup: "", destination: "", date: "", load: "" };
const directContactLinkClass = "flex min-h-16 items-center gap-4 rounded-none border-b border-silver/20 py-4 transition-colors hover:border-gold";
const groupClass = "border-t border-silver/20 pt-5";
const legendClass = "type-label pr-3";


const Contact = ({ selectedService }) => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!selectedService || !SERVICE_OPTIONS.includes(selectedService.service)) return;
    setForm(current => ({ ...current, service: selectedService.service }));
    setErrors(current => ({ ...current, service: undefined }));
    setStatus("idle");
  }, [selectedService]);

  const updateField = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitError("");
    if (status === "sent") setStatus("idle");
  };

  const selectService = (serviceName) => {
    setForm((current) => ({ ...current, service: serviceName }));
    setErrors((current) => ({ ...current, service: undefined }));
    if (status === "sent") setStatus("idle");
  };

  const validate = () => {
    const nextErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();
    if (name.length < 2) nextErrors.name = "Please enter your name.";
    else if (name.length > 120) nextErrors.name = "Name cannot exceed 120 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Please enter a valid email address.";
    else if (email.length > 254) nextErrors.email = "Email cannot exceed 254 characters.";
    if (phone && !/^[\d\s+\-()]{6,40}$/.test(phone)) nextErrors.phone = "Please enter a valid phone number or leave it blank.";
    if (!SERVICE_OPTIONS.includes(form.service)) nextErrors.service = "Please choose a service.";
    if (message.length < 10) nextErrors.message = "Please add at least 10 characters about your freight.";
    else if (message.length > 4000) nextErrors.message = "Message cannot exceed 4,000 characters.";
    ["pickup", "destination"].forEach(key => {
      if (form[key].trim().length < 2) nextErrors[key] = `Please enter the ${key} suburb or postcode.`;
      else if (form[key].length > 160) nextErrors[key] = "Please use 160 characters or fewer.";
    });
    if (form.load.length > 240) nextErrors.load = "Please use 240 characters or fewer.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current || !validate()) return;
    if (form.botcheck) {
      setForm(initialForm);
      setStatus("sent");
      return;
    }
    const accessKey = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY || process.env.REACT_APP_WEB3FORMS_KEY || SITE.web3formsKey;
    if (!accessKey) {
      setSubmitError("The quote form is not configured yet. Please call or email us instead.");
      return;
    }

    submittingRef.current = true;
    setStatus("sending");
    setSubmitError("");
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name.trim(), email: form.email.trim(),
          phone: form.phone.trim() || "Not provided", service: form.service,
          pickup: form.pickup.trim(), destination: form.destination.trim(),
          preferred_date: form.date || "Flexible / not provided", load_details: form.load.trim() || "Not provided",
          message: form.message.trim(), botcheck: form.botcheck,
          subject: `New Freight Quote Enquiry - ${form.service}`,
          from_name: "Aftab & Sons Transport Website",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw new Error(result.message || "Web3Forms could not send the enquiry.");
      setForm(initialForm);
      setErrors({});
      setStatus("sent");
    } catch (error) {
      setStatus("idle");
      setSubmitError(error.name === "AbortError" ? "The request timed out. Please try again or call us directly." : error.message || "Your enquiry could not be sent. Please try again.");
    } finally {
      clearTimeout(timeoutId);
      submittingRef.current = false;
    }
  };

  const inputClass = "mt-2 rounded-none border-[#C0C0C0]/20 bg-[#141414] text-white placeholder:text-[#A1A1AA]/60 transition-colors duration-200 focus-visible:border-[#C81010] focus-visible:ring-1 focus-visible:ring-[#C81010] focus-visible:ring-offset-0";
  const labelClass = "text-xs font-bold tracking-[0.2em] text-silver uppercase";
  const fieldError = (key) => errors[key] ? <p id={`quote-${key}-error`} data-testid={`quote-${key}-error`} role="alert" className="mt-2 text-xs text-[#FF6464]">{errors[key]}</p> : null;

  const textField = ({ key, label, required, type = "text", placeholder, maxLength = 160, ...rest }) => (
    <div key={key}>
      <Label htmlFor={`quote-${key}`} className={`${labelClass} block`}>{label}{required && <span className="text-danger"> *</span>}</Label>
      <Input id={`quote-${key}`} name={key} data-testid={`quote-${key}-input`} type={type} value={form[key]} onChange={updateField(key)} required={required} maxLength={maxLength} placeholder={placeholder} className={inputClass} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `quote-${key}-error` : undefined} {...rest} />
      {fieldError(key)}
    </div>
  );

  return (
    <section id="contact" data-testid="contact-section" className="relative overflow-hidden bg-carbon py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[36rem]" aria-hidden="true">
        <img src={IMAGES.contactDusk} alt="" width="1376" height="768" loading="lazy" decoding="async" className="h-full w-full object-cover object-bottom opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/70 to-carbon/20" />
      </div>

      <div className="scene-wrap relative z-10">
        <p className="type-label mb-4">Get a Quote</p>
        <h2 data-testid="contact-heading" className="type-scene text-snow">Let&apos;s Move Your Freight</h2>
        <p className="type-body mt-5 text-silver">Tell us what you need moved, where it is going and when you need it transported.</p>

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <div className="bg-graphite p-5 sm:p-10">
            <div className="flex flex-wrap gap-2">
              {SERVICE_OPTIONS.slice(0, 4).map((serviceName) => (
                <button type="button" key={serviceName} aria-pressed={form.service === serviceName} onClick={() => selectService(serviceName)} className={`min-h-11 border px-4 text-xs font-bold uppercase tracking-wider transition-colors ${form.service === serviceName ? "border-gold bg-gold/15 text-gold" : "border-silver/30 text-silver hover:border-gold"}`}>
                  {serviceName}
                </button>
              ))}
            </div>

            <form data-testid="quote-form" onSubmit={onSubmit} noValidate className="mt-8 space-y-8">
              <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <Label htmlFor="quote-botcheck">Website</Label>
                <Input id="quote-botcheck" name="botcheck" value={form.botcheck} onChange={updateField("botcheck")} tabIndex={-1} autoComplete="off" />
              </div>
              <fieldset className={groupClass}>
                <legend className={legendClass}>About you</legend>
                <div className="mt-3 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {textField({ key: "name", label: "Name", required: true, placeholder: "Your name", maxLength: 120, autoComplete: "name" })}
                  {textField({ key: "email", label: "Email", required: true, type: "email", placeholder: "you@company.com.au", maxLength: 254, autoComplete: "email" })}
                  {textField({ key: "phone", label: "Phone", type: "tel", placeholder: "Optional", maxLength: 40, autoComplete: "tel", inputMode: "tel" })}
                </div>
              </fieldset>
              <fieldset className={groupClass}>
                <legend className={legendClass}>Your freight journey</legend>
                <div className="mt-3 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <Label htmlFor="quote-service" className={labelClass}>Service <span className="text-[#FF6464]">*</span></Label>
                  <div className="relative mt-2">
                    <select id="quote-service" name="service" data-testid="quote-service-select" value={form.service} onChange={updateField("service")} required aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "quote-service-error" : undefined} className="flex min-h-11 w-full appearance-none rounded-none border border-[#C0C0C0]/20 bg-[#141414] px-3 pr-10 text-sm text-white focus:border-[#C81010] focus:outline-none focus:ring-1 focus:ring-[#C81010]">
                      <option value="" disabled>Select a service</option>
                      {SERVICE_OPTIONS.map((service) => <option key={service} value={service}>{service}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-3.5 right-3 h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                  </div>
                  {fieldError("service")}
                </div>
                  {textField({ key: "date", label: "Preferred pickup date", type: "date" })}
                  {textField({ key: "pickup", label: "Pickup suburb / postcode", required: true })}
                  {textField({ key: "destination", label: "Delivery suburb / postcode", required: true })}
                </div>
              </fieldset>
              <fieldset className={groupClass}>
                <legend className={legendClass}>Your freight</legend>
                <div className="mt-3 space-y-6">
                  {textField({ key: "load", label: "Weight, pallets / dimensions", placeholder: "Approximate, if known", maxLength: 240 })}
                  <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="quote-message" className={labelClass}>Freight Details <span className="text-[#FF6464]">*</span></Label>
                  <span className="text-xs text-[#A1A1AA]">{form.message.length}/4000</span>
                </div>
                <Textarea id="quote-message" name="message" data-testid="quote-message-input" value={form.message} onChange={updateField("message")} placeholder="What are you moving, from where to where, and roughly when?" rows={5} minLength={10} maxLength={4000} required className={inputClass} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "quote-message-error" : undefined} />
                {fieldError("message")}
                  </div>
                </div>
              </fieldset>
              <button type="submit" data-testid="quote-submit-button" disabled={status === "sending"} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                {status === "sending" ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending Enquiry...</> : <><Send className="h-5 w-5" aria-hidden="true" /> Send Enquiry</>}
              </button>
              {status === "sent" && <div data-testid="quote-success-message" role="status" className="flex items-center gap-3 border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-4 text-sm text-[#D4AF37]"><CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" /><span>Enquiry received — thank you. We will review your freight details.</span></div>}
              {submitError && <p data-testid="quote-submit-error" role="alert" className="border border-[#C81010]/40 bg-[#C81010]/10 p-4 text-sm text-[#FFB4B4]">{submitError}</p>}
            </form>
          </div>

          <div className="self-start lg:sticky lg:top-28">
            <h3 className="type-sub text-snow">Prefer to Talk?</h3>
            <p className="mt-4 text-sm leading-relaxed text-steel">Call, WhatsApp or email us directly about your freight requirements.</p>
            <div className="mt-8">
                <a href={SITE.phoneHref} data-testid="contact-call-button" className={directContactLinkClass}><span className="flex h-11 w-11 shrink-0 items-center justify-center border border-silver/20"><Phone className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" /></span><span><span className="block text-xs font-bold tracking-[0.25em] text-[#A1A1AA] uppercase">Call Us</span><span className="block text-lg font-semibold text-white">{SITE.phoneDisplay}</span></span></a>
                <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-button" className={directContactLinkClass}><span className="flex h-11 w-11 shrink-0 items-center justify-center border border-silver/20"><MessageCircle className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" /></span><span><span className="block text-xs font-bold tracking-[0.25em] text-[#A1A1AA] uppercase">WhatsApp</span><span className="block text-lg font-semibold text-white">Message us directly</span></span></a>
                <a href={`mailto:${SITE.email}`} data-testid="contact-email-button" className={directContactLinkClass}><span className="flex h-11 w-11 shrink-0 items-center justify-center border border-silver/20"><Mail className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" /></span><span><span className="block text-xs font-bold tracking-[0.25em] text-[#A1A1AA] uppercase">Email Us</span><span className="block break-all text-base font-semibold text-white sm:text-lg">{SITE.email}</span></span></a>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-steel">{SITE.line2}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
