"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Mail, MapPin, Clock } from "lucide-react";
import { MaskedText } from "@/components/MaskedText";
import { WovenPillButton } from "@/components/WovenPillButton";

const INQUIRY_OPTIONS = [
  "Keynote Invitation",
  "Institutional MoU",
  "Research Collaboration",
  "Doctoral Supervision",
] as const;

interface FormState {
  fullName: string;
  email: string;
  inquiryType: string;
  institution: string;
  message: string;
}

export function OfficeContactForm() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    inquiryType: INQUIRY_OPTIONS[0],
    institution: "",
    message: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please provide a valid institutional or personal email address.");
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      setError("Please include a brief note (at least 10 characters) describing your inquiry.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="adaptive-section bg-[#F4F1EA] py-14 md:py-24 px-5 sm:px-6 md:px-14"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left 5 Cols: Display Heading + Secretariat Info */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-6">
            <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
            <span>Direct Correspondence</span>
          </div>

          <MaskedText
            as="h1"
            immediate
            lines={["Office of the", "Principal."]}
            className="font-light text-[clamp(2.5rem,4.6vw,4.1rem)] leading-[1.06] tracking-[-0.03em] text-[#181817]"
          />

          <p className="mt-6 text-[15px] leading-[1.68] text-[#42413D] max-w-[400px]">
            For formal invitations, accreditation consultations, sponsored
            research inquiries, and institutional partnerships, please address
            the Principal&apos;s Secretariat directly.
          </p>

          <div className="mt-10 pt-8 border-t border-[#D6D2C7] space-y-5 text-[14px] text-[#42413D]">
            <div className="flex items-start gap-3.5">
              <Mail
                className="w-4 h-4 mt-1 text-[#284599] shrink-0"
                strokeWidth={1.35}
              />
              <div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#7A776F] mb-1">
                  Secretariat Email
                </div>
                <a
                  href="mailto:principal.deshmukh@engineering-institute.edu.in"
                  className="hover:text-[#284599] transition-colors break-all"
                >
                  principal.deshmukh@engineering-institute.edu.in
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock
                className="w-4 h-4 mt-1 text-[#284599] shrink-0"
                strokeWidth={1.35}
              />
              <div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#7A776F] mb-1">
                  Office Hours
                </div>
                <div>Monday – Friday, 09:30 – 17:30 IST</div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin
                className="w-4 h-4 mt-1 text-[#284599] shrink-0"
                strokeWidth={1.35}
              />
              <div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#7A776F] mb-1">
                  Campus Address
                </div>
                <div>
                  Administrative Block, Second Floor
                  <br />
                  Shivajinagar Technical Campus, Pune 411005
                  <br />
                  Maharashtra, India
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Minimalist Hairline Form */}
        <div className="lg:col-span-7 lg:pt-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-[#D6D2C7] bg-[#F3F0E8] p-10 md:p-12"
              >
                <div className="w-12 h-12 rounded-full bg-[#284599] text-white flex items-center justify-center mb-6">
                  <Check className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-light text-3xl tracking-[-0.025em] text-[#181817]">
                  Correspondence Received.
                </h3>
                <p className="mt-4 text-[15px] leading-[1.68] text-[#42413D] max-w-[480px]">
                  Thank you, {form.fullName}. Your note regarding{" "}
                  <span className="text-[#181817] font-medium">
                    {form.inquiryType}
                  </span>{" "}
                  has been logged for the Principal&apos;s Secretariat. A formal
                  response typically follows within two working days.
                </p>
                <div className="mt-8">
                  <WovenPillButton
                    variant="dark"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        fullName: "",
                        email: "",
                        inquiryType: INQUIRY_OPTIONS[0],
                        institution: "",
                        message: "",
                      });
                    }}
                  >
                    SEND ANOTHER NOTE
                  </WovenPillButton>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-7"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[10px] uppercase tracking-[0.14em] text-[#7A776F] mb-1"
                    >
                      Full Name*
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="DR. ANANYA KULKARNI"
                      className="w-full border-b border-[#D6D2C7] bg-transparent py-4 text-[16px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#181817] placeholder:text-[#7A776F]/60 focus:border-[#284599] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[10px] uppercase tracking-[0.14em] text-[#7A776F] mb-1"
                    >
                      Email*
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="NAME@UNIVERSITY.EDU.IN"
                      className="w-full border-b border-[#D6D2C7] bg-transparent py-4 text-[16px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#181817] placeholder:text-[#7A776F]/60 focus:border-[#284599] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="inquiryType"
                      className="block text-[10px] uppercase tracking-[0.14em] text-[#7A776F] mb-1"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={handleChange}
                      className="w-full border-b border-[#D6D2C7] bg-transparent py-4 text-[16px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#181817] focus:border-[#284599] outline-none transition-colors cursor-pointer"
                    >
                      {INQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#F4F1EA]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="institution"
                      className="block text-[10px] uppercase tracking-[0.14em] text-[#7A776F] mb-1"
                    >
                      Institution / Organization
                    </label>
                    <input
                      id="institution"
                      name="institution"
                      type="text"
                      value={form.institution}
                      onChange={handleChange}
                      placeholder="INSTITUTE OR ENTERPRISE NAME"
                      className="w-full border-b border-[#D6D2C7] bg-transparent py-4 text-[16px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#181817] placeholder:text-[#7A776F]/60 focus:border-[#284599] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[10px] uppercase tracking-[0.14em] text-[#7A776F] mb-1"
                  >
                    Message*
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="SHARE BRIEF CONTEXT, PROPOSED DATES, OR COLLABORATION SCOPE..."
                    className="w-full border-b border-[#D6D2C7] bg-transparent py-4 text-[16px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#181817] placeholder:text-[#7A776F]/60 focus:border-[#284599] outline-none transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-[12px] tracking-[0.04em] text-[#9E2A2B]"
                  >
                    {error}
                  </p>
                )}

                <div className="pt-3 flex flex-wrap items-center justify-between gap-4">
                  <WovenPillButton type="submit" variant="solid">
                    SUBMIT INQUIRY
                  </WovenPillButton>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#7A776F]">
                    All fields marked * are required
                  </span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
