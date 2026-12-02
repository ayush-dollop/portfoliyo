"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { useState, type FormEvent } from "react";
import { resumeData } from "@/data/resume";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { playUiSound } from "@/lib/sound";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveredViaApi, setDeliveredViaApi] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.personal.email);
      playUiSound("success");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.message.trim()
    ) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = (await res.json()) as {
        delivered?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error ?? "Please verify your details and try again.");
        setSubmitting(false);
        return;
      }
      setDeliveredViaApi(Boolean(data.delivered));
      playUiSound("success");
      setSubmitted(true);
    } catch {
      // Fallback smoothly to mailto confirmation if offline
      setDeliveredViaApi(false);
      playUiSound("pop");
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${resumeData.personal.email}?subject=${encodeURIComponent(
    formState.subject || `Portfolio Inquiry from ${formState.name}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let’s build something"
          accentWord="dependable."
          description="Available for full-stack MERN roles, frontend engineering, and collaborative web builds."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <SpotlightCard className="rounded-2xl border border-border bg-bg-elevated p-6">
                <div className="font-mono text-[11px] uppercase tracking-widest text-accent mb-4">
                  Direct Contact
                </div>

                {/* Email with Copy */}
                <div className="rounded-xl border border-border bg-bg p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-text-muted">
                      <Mail className="h-3.5 w-3.5 text-accent" />
                      Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      data-cursor="COPY"
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-bg-elevated px-2.5 py-1 font-mono text-[10px] text-text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-accent" />
                          <span className="text-accent">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${resumeData.personal.email}`}
                    className="mt-2 block text-sm sm:text-base font-medium text-text hover:text-accent transition-colors break-all"
                  >
                    {resumeData.personal.email}
                  </a>
                </div>

                {/* Phone & Location */}
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <a
                    href={`tel:${resumeData.personal.phone.replace(/\s+/g, "")}`}
                    className="rounded-xl border border-border bg-bg p-4 transition-colors hover:border-border-strong"
                  >
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] text-text-muted">
                      <Phone className="h-3.5 w-3.5 text-accent" />
                      Phone
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-text">
                      {resumeData.personal.phone}
                    </div>
                  </a>

                  <div className="rounded-xl border border-border bg-bg p-4">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] text-text-muted">
                      <MapPin className="h-3.5 w-3.5 text-accent" />
                      Location
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-text">
                      {resumeData.personal.location}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Social Links */}
            <Reveal delay={0.08}>
              <div className="grid grid-cols-2 gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  href={resumeData.personal.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="group flex items-center justify-between rounded-2xl border border-border bg-bg-elevated p-4 transition-colors hover:border-accent"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="h-5 w-5 text-text group-hover:text-accent transition-colors" />
                    <span className="text-sm font-medium text-text">GitHub</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-text-muted group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  href={resumeData.personal.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="group flex items-center justify-between rounded-2xl border border-border bg-bg-elevated p-4 transition-colors hover:border-accent"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="h-5 w-5 text-text group-hover:text-accent transition-colors" />
                    <span className="text-sm font-medium text-text">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-text-muted group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              </div>
            </Reveal>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.06}>
              <SpotlightCard className="rounded-2xl border border-border bg-bg-elevated p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-text">
                      Send a Message
                    </h3>
                    <p className="text-xs text-text-muted mt-0.5">
                      Compose an inquiry or launch directly in your email client.
                    </p>
                  </div>
                  <a
                    href={`mailto:${resumeData.personal.email}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3.5 py-1.5 font-mono text-[11px] text-accent hover:border-accent transition-colors"
                  >
                    <Mail className="h-3 w-3" />
                    <span>Direct Email CTA</span>
                  </a>
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-accent/30 bg-accent-soft p-6 text-center"
                  >
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Check className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 text-lg font-semibold text-text">
                      {deliveredViaApi
                        ? "Message Delivered"
                        : "Message Ready to Deliver"}
                    </h4>
                    <p className="mt-1.5 text-sm text-text-muted max-w-md mx-auto">
                      {deliveredViaApi
                        ? `Thank you, ${formState.name}. Your inquiry has been sent and I will reply shortly.`
                        : `Thank you, ${formState.name}. Click below to send this message directly via your mail client, or reset to compose another note.`}
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-full bg-text px-5 py-2.5 text-xs font-medium text-bg"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Open in Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormState({
                            name: "",
                            email: "",
                            subject: "",
                            message: "",
                          });
                        }}
                        className="rounded-full border border-border-strong bg-bg px-4 py-2.5 text-xs font-medium text-text"
                      >
                        Write Another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, name: e.target.value }))
                          }
                          placeholder="Recruiter or Hiring Manager"
                          className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, email: e.target.value }))
                          }
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2"
                      >
                        Subject (Optional)
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formState.subject}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, subject: e.target.value }))
                        }
                        placeholder="Full Stack Developer Opportunity"
                        className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, message: e.target.value }))
                        }
                        placeholder="Share role details, project scope, or schedule a conversation..."
                        className="w-full resize-y rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                      />
                    </div>

                    {error ? (
                      <p role="alert" className="text-xs text-red-400">
                        {error}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <span className="font-mono text-[11px] text-text-subtle">
                        Typical response within 24 hours
                      </span>
                      <MagneticButton
                        type="submit"
                        disabled={submitting}
                        data-cursor="SEND"
                        className="inline-flex items-center gap-2 rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
                      >
                        <span>{submitting ? "Sending..." : "Send Message"}</span>
                        {submitting ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Send className="h-3.5 w-3.5" />
                        )}
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
