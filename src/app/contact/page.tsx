"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";

const PHONE_NUMBER = "+92 322 6039494";
const PHONE_HREF = "tel:+923226039494";
const WHATSAPP_URL = "https://wa.me/923226039494";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
  "4fe25c2f-3081-4d76-9237-a05df86b4ba7";

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.3.6.9 1.2 1.6 1.6.2.1.4 0 .5-.1l.6-.4c.2-.1.4-.1.6 0l1.5.7c.3.1.4.3.4.5v.5c0 .4-.2.7-.6.9-.6.3-1.4.4-2.4 0-1.4-.5-2.8-1.6-3.7-2.9-.7-1-1-2-.7-2.8.1-.3.3-.5.4-.6z" />
    </svg>
  );
}

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    message: string;
    sentViaWeb3Forms: boolean;
  } | null>(null);

  // Sync aria-invalid, aria-describedby error IDs, and :user-invalid fallback
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const dirtyState = new WeakMap<
      Element,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    let announceTimer: ReturnType<typeof setTimeout> | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceFieldError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      const errorNode = errorId ? document.getElementById(errorId) : null;
      if (!errorNode || !announcerRef.current) return;
      clearTimeout(announceTimer);
      announcerRef.current.textContent = "";
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = errorNode.textContent?.trim() || "";
        }
      }, 450);
    };

    const syncControl = (
      el: HTMLInputElement | HTMLTextAreaElement,
      announce = false,
      forceInvalidCheck = false
    ) => {
      let invalid = false;
      if (supportsUserInvalid) {
        invalid = el.matches(":user-invalid");
      } else {
        const state = dirtyState.get(el);
        const touched =
          forceInvalidCheck || (state?.hasInteracted && state?.hasBlurred);
        if (touched) {
          invalid = !el.validity.valid;
          el.classList.toggle("user-invalid-fallback", invalid);
          el.classList.toggle("user-valid-fallback", !invalid);
        }
      }

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceFieldError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    form
      .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")
      .forEach((el) => {
        if (el.name !== "botcheck") el.setAttribute("aria-invalid", "false");
      });

    const onBlur = (e: Event) => {
      const el = e.target;
      if (
        !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) ||
        el.name === "botcheck"
      )
        return;
      const st = dirtyState.get(el) || {
        hasInteracted: false,
        hasBlurred: false,
      };
      st.hasBlurred = true;
      dirtyState.set(el, st);
      syncControl(el, true);
    };

    const onInput = (e: Event) => {
      const el = e.target;
      if (
        !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) ||
        el.name === "botcheck"
      )
        return;
      const st = dirtyState.get(el) || {
        hasInteracted: false,
        hasBlurred: false,
      };
      st.hasInteracted = true;
      dirtyState.set(el, st);
      if (el.hasAttribute("aria-invalid")) {
        syncControl(el, false);
      }
    };

    const onInvalid = (e: Event) => {
      const el = e.target;
      if (
        !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) ||
        el.name === "botcheck"
      )
        return;
      dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
      announced.add(el);
      syncControl(el, false, true);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, [submittedData]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_NUMBER);
      setPhoneCopied(true);
      setTimeout(() => setPhoneCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedData) return;
    const text = `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setMessageCopied(true);
      setTimeout(() => setMessageCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitError(null);

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<
        HTMLInputElement | HTMLTextAreaElement
      >(":invalid");
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    if (data.get("botcheck")) return;

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!WEB3FORMS_ACCESS_KEY) {
      setSubmittedData({
        name,
        email,
        message,
        sentViaWeb3Forms: false,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          email,
          message,
          subject: `Portfolio Inquiry from ${name}`,
          from_name: "ASIM RASHEED Portfolio",
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to deliver message right now."
        );
      }

      setSubmittedData({
        name,
        email,
        message,
        sentViaWeb3Forms: true,
      });
      form.reset();
    } catch (err) {
      const errMessage =
        err instanceof Error
          ? err.message
          : "Network issue while sending your message.";
      setSubmitError(
        `${errMessage} You can email ${CONTACT_INFO.email} directly or chat on WhatsApp.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Polite live region for form error announcements */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      {/* Header Intro */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5500]/35 bg-[var(--accent-soft)] px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#FF5500]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5500]" />
          <span>
            Open to Senior Creative Roles &amp; Select Collaborations • Global /
            Remote
          </span>
        </div>

        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
          Let&apos;s Connect
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          Whether you&apos;re hiring for a senior creative role, exploring a
          multidisciplinary collaboration, or discussing a visual
          production—I&apos;d love to hear from you.
        </p>
      </div>

      {/* Clean Two-Column Executive Layout */}
      <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Direct Contact & Profiles */}
        <div className="space-y-5 lg:col-span-5">
          {/* Direct Email Card with One-Click Copy */}
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Direct Email
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2.5 text-base font-semibold text-[var(--text)] transition-colors hover:text-[#FF5500] sm:text-lg"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#FF5500]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>{CONTACT_INFO.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  emailCopied
                    ? "border-[#16A34A] bg-[#16A34A]/15 text-[#16A34A]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[#FF5500] hover:text-[#FF5500]"
                }`}
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Phone Number Row with One-Click Copy */}
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Direct Phone
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2.5 text-base font-semibold text-[var(--text)] transition-colors hover:text-[#FF5500] sm:text-lg"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#FF5500]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>{PHONE_NUMBER}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  phoneCopied
                    ? "border-[#16A34A] bg-[#16A34A]/15 text-[#16A34A]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[#FF5500] hover:text-[#FF5500]"
                }`}
              >
                {phoneCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* WhatsApp Direct Chat Row */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:border-emerald-500/70 hover:shadow-[0_12px_32px_rgba(16,185,129,0.14)]"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Instant Messaging
            </p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-base font-semibold text-[var(--text)] transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400 sm:text-lg">
                    Chat on WhatsApp
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Direct voice &amp; text · Quick response
                  </p>
                </div>
              </div>

              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] transition-colors group-hover:border-emerald-500 group-hover:bg-emerald-500 group-hover:text-white">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </a>

          {/* Quick Profiles & Resume */}
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Profiles &amp; Credentials
            </p>

            <div className="mt-4 space-y-3">
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3.5 transition-colors hover:border-[#FF5500]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] font-display text-sm font-extrabold text-[#FF5500]">
                    in
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)] group-hover:text-[#FF5500]">
                      LinkedIn
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      {CONTACT_INFO.linkedinDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/Asim-Rasheed-Resume.pdf"
                download="Asim-Rasheed-Resume.pdf"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3.5 transition-colors hover:border-[#FF5500]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#FF5500]">
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)] group-hover:text-[#FF5500]">
                      Resume / CV (PDF)
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      15+ Years · Motion, 3D &amp; Gen AI
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Studio Base Metadata */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>{CONTACT_INFO.location} (UTC+5)</span>
              </span>
              <span>Global / Remote</span>
            </div>
          </div>
        </div>

        {/* Right Column: Minimal 3-Field Message Form (Web3Forms) */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
            {submittedData ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-start gap-5 py-6"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16A34A]/15 text-[#16A34A]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {submittedData.sentViaWeb3Forms
                      ? "Message Sent!"
                      : "Message Ready to Send"}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {submittedData.sentViaWeb3Forms ? (
                      <>
                        Thank you,{" "}
                        <strong className="text-[var(--text)]">
                          {submittedData.name}
                        </strong>
                        . Your note has been delivered directly to{" "}
                        <span className="text-[var(--text)]">
                          {CONTACT_INFO.email}
                        </span>
                        — I&apos;ll reply within 24 hours.
                      </>
                    ) : (
                      <>
                        Thank you,{" "}
                        <strong className="text-[var(--text)]">
                          {submittedData.name}
                        </strong>
                        . Open your email client below to deliver your note
                        directly to{" "}
                        <span className="text-[var(--text)]">
                          {CONTACT_INFO.email}
                        </span>
                        , or copy it to your clipboard.
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {!submittedData.sentViaWeb3Forms && (
                    <a
                      href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                        `Hello Asim — Message from ${submittedData.name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${submittedData.name}\nEmail: ${submittedData.email}\n\n${submittedData.message}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e34b00]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[#FF5500]"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{messageCopied ? "Copied!" : "Copy Message"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="rounded-full px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                  >
                    Send Another Note
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                {/* Web3Forms Honeypot Field */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text)]">
                    Send a Quick Note
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    Direct, zero-friction message — I reply within 24 hours.
                  </p>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 rounded-2xl border border-[#E53935]/40 bg-[#E53935]/10 px-4 py-3 text-xs leading-relaxed text-[#E53935] sm:text-sm"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{submitError}</span>
                    </div>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="inline-flex items-center gap-1 self-start pl-6 font-mono text-[11px] font-semibold underline underline-offset-4 hover:opacity-80"
                    >
                      <span>Email {CONTACT_INFO.email} directly</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* 1. Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[var(--text)]"
                    >
                      Name *
                    </label>
                    <span
                      id="name-hint"
                      className="mt-0.5 block text-xs text-[var(--text-muted)]"
                    >
                      Your full name
                    </span>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="Asim Rasheed"
                      aria-describedby="name-hint"
                      data-error="name-error"
                      className="field-control mt-2 w-full rounded-xl px-4 py-3 text-sm"
                    />
                    <p
                      id="name-error"
                      className="field-error-msg mt-1.5 items-center gap-1.5 text-xs text-[#E53935]"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Error: Please enter your name (at least 2 characters).
                      </span>
                    </p>
                  </div>

                  {/* 2. Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[var(--text)]"
                    >
                      Email *
                    </label>
                    <span
                      id="email-hint"
                      className="mt-0.5 block text-xs text-[var(--text-muted)]"
                    >
                      Format: you@company.com
                    </span>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="asim@studio.com"
                      aria-describedby="email-hint"
                      data-error="email-error"
                      className="field-control mt-2 w-full rounded-xl px-4 py-3 text-sm"
                    />
                    <p
                      id="email-error"
                      className="field-error-msg mt-1.5 items-center gap-1.5 text-xs text-[#E53935]"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Error: Enter an email address in the format
                        you@example.com.
                      </span>
                    </p>
                  </div>
                </div>

                {/* 3. Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[var(--text)]"
                  >
                    Message *
                  </label>
                  <span
                    id="message-hint"
                    className="mt-0.5 block text-xs text-[var(--text-muted)]"
                  >
                    At least 10 characters
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    rows={5}
                    placeholder="Share a quick note about the role, team, or project..."
                    aria-describedby="message-hint"
                    data-error="message-error"
                    className="field-control mt-2 w-full resize-y rounded-xl px-4 py-3 text-sm"
                  />
                  <p
                    id="message-error"
                    className="field-error-msg mt-1.5 items-center gap-1.5 text-xs text-[#E53935]"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Error: Please enter a short message (at least 10
                      characters).
                    </span>
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5500] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(255,85,0,0.28)] transition-all hover:bg-[#e34b00] hover:shadow-[0_14px_34px_rgba(255,85,0,0.38)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
