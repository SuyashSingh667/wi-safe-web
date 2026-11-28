"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import { CloudShader } from "@/components/ui/cloud-shader";
import { useSeason } from "@/components/SeasonProvider";

const CONTACT_EMAIL = "456aayushsharma@gmail.com";
const CONTACT_PHONE = "8384001631";

export default function ContactPage() {
  const { id } = useSeason();
  const isGreen = id === "spring";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [needsActivation, setNeedsActivation] = useState(false);

  const mailtoFallbackHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[WI-Safe] Message from ${name || "Website Visitor"}`
  )}&body=${encodeURIComponent(
    `From: ${name} (${email})\n\n${message}`
  )}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    setSubmitting(true);
    setStatusError(null);
    setNeedsActivation(false);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            _subject: `[WI-Safe] New message from ${trimmedName}`,
            _replyto: trimmedEmail,
            _template: "table",
            _captcha: "false",
            _honey: honeypot,
            _url:
              typeof window !== "undefined"
                ? window.location.href
                : "https://wi-safe-web.vercel.app/contact",
          }),
        }
      );

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isSuccess =
        response.ok &&
        data !== null &&
        (data.success === true || data.success === "true");

      if (isSuccess) {
        setSubmitted(true);
        return;
      }

      const serverMsg = typeof data?.message === "string" ? data.message : "";
      if (/activation|activate/i.test(serverMsg)) {
        setNeedsActivation(true);
        setStatusError(
          `One-time activation email sent to ${CONTACT_EMAIL}. Open that inbox and click "Activate Form" once, then submit again.`
        );
      } else {
        setStatusError(
          serverMsg ||
            `Could not send automatically right now. You can use the mail app button below to reach ${CONTACT_EMAIL}.`
        );
      }
    } catch {
      setStatusError(
        `Network error while sending. You can email ${CONTACT_EMAIL} directly using your mail app.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setHoneypot("");
    setSubmitted(false);
    setStatusError(null);
    setNeedsActivation(false);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="relative z-50 w-full px-4 sm:px-6 pt-4 sm:pt-5 pb-1 flex items-center justify-start">
        <Link
          href="/"
          data-cursor="hover"
          className="frost-btn !py-2 !px-4 !text-xs"
        >
          <svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span>Back to Dashboard</span>
        </Link>
      </header>

      {/* Single Centered Aesthetic Cloud Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-8">
        <CloudShader
          speed={1.05}
          count={6}
          skyTopColor={isGreen ? "#102e1d" : "#12315f"}
          skyBottomColor={isGreen ? "#26613e" : "#2e68a6"}
          cloudColor={isGreen ? "#cbeed5" : "#d8ebff"}
          className="w-full max-w-xl rounded-3xl border border-ice-200/35 bg-[#0a1d3a] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.8)]"
        >
          <div
            className={`w-full p-7 sm:p-10 [text-shadow:0_1px_10px_rgba(3,8,18,0.85)] ${
              isGreen
                ? "bg-gradient-to-b from-[#041009]/42 via-[#05140b]/50 to-[#040d07]/62"
                : "bg-gradient-to-b from-[#040c1a]/42 via-[#050f20]/50 to-[#040a16]/62"
            }`}
          >
            <div className="mb-8">
              <p className="text-[11px] uppercase tracking-[0.26em] text-ice-200 mb-2">
                Vendici Studios · WI-Safe
              </p>
              <h1
                id="contact-heading"
                className="text-4xl sm:text-5xl font-bold tracking-tight text-ice-50"
              >
                Contact Us
              </h1>
              <p className="mt-2 text-sm text-ice-100 leading-relaxed">
                Have a question or want to collaborate? Send a quick note below.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="py-8 text-center space-y-4"
              >
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Message Sent
                </div>
                <h2 className="text-2xl font-semibold text-ice-50">
                  Thanks, {name}.
                </h2>
                <p className="text-sm text-ice-100 max-w-sm mx-auto leading-relaxed">
                  Your message has been delivered to{" "}
                  <span className="text-ice-50">{CONTACT_EMAIL}</span>. Ayush
                  can reply directly to{" "}
                  <span className="text-ice-50">{email}</span>.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetForm}
                    data-cursor="hover"
                    className="frost-btn frost-btn--primary"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form
                action={`https://formsubmit.co/${CONTACT_EMAIL}`}
                method="POST"
                onSubmit={handleSubmit}
                aria-labelledby="contact-heading"
                className="space-y-5"
              >
                {/* Honeypot field hidden from users and assistive technology */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
                >
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] uppercase tracking-[0.2em] text-ice-200 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-[#050c19]/72 backdrop-blur-md border border-ice-200/35 px-3.5 py-2.5 min-h-[48px] text-base text-ice-50 placeholder:text-ice-200/65 focus:border-ice-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ice-200 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] uppercase tracking-[0.2em] text-ice-200 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-[#050c19]/72 backdrop-blur-md border border-ice-200/35 px-3.5 py-2.5 min-h-[48px] text-base text-ice-50 placeholder:text-ice-200/65 focus:border-ice-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ice-200 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] uppercase tracking-[0.2em] text-ice-200 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full rounded-xl bg-[#050c19]/72 backdrop-blur-md border border-ice-200/35 px-3.5 py-2.5 text-base text-ice-50 placeholder:text-ice-200/65 focus:border-ice-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ice-200 transition-colors resize-y"
                  />
                </div>

                {statusError ? (
                  <div
                    role="alert"
                    className={`rounded-xl border px-3.5 py-3 text-xs leading-relaxed backdrop-blur-md flex flex-col gap-2 ${
                      needsActivation
                        ? "bg-[#1a1608]/80 border-amber-300/45 text-amber-100"
                        : "bg-[#220b12]/80 border-rose-300/45 text-rose-100"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span aria-hidden className="font-bold">
                        !
                      </span>
                      <span>{statusError}</span>
                    </div>
                    {!needsActivation ? (
                      <a
                        href={mailtoFallbackHref}
                        data-cursor="hover"
                        className="underline underline-offset-2 text-ice-100 hover:text-ice-50 w-fit"
                      >
                        Open Mail App instead
                      </a>
                    ) : null}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  data-cursor="hover"
                  data-magnetic
                  className="w-full min-h-[48px] frost-btn frost-btn--primary justify-center disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {submitting ? "Sending..." : "Send Message"}
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
            )}

            {/* Minimal Direct Contact Strip inside the same cloud card */}
            <div className="mt-7 pt-5 border-t border-ice-200/25 flex flex-wrap items-center justify-between gap-3 text-xs text-ice-100">
              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  data-cursor="hover"
                  className="hover:text-ice-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ice-200 rounded"
                >
                  {CONTACT_EMAIL}
                </a>
                <CopyEmail
                  email={CONTACT_EMAIL}
                  className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-ice-200/45 bg-[#050c19]/45 backdrop-blur-sm text-ice-100 hover:border-ice-100 hover:text-ice-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ice-200 transition-colors"
                >
                  Copy
                </CopyEmail>
              </div>
              <a
                href={`tel:${CONTACT_PHONE}`}
                data-cursor="hover"
                className="hover:text-ice-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ice-200 rounded"
              >
                {CONTACT_PHONE}
              </a>
            </div>
          </div>
        </CloudShader>
      </main>

      <footer className="relative z-10 px-6 sm:px-10 md:px-14 py-5 text-center text-[11px] uppercase tracking-[0.25em] text-ice-300/80">
        © 2026 Vendici Studios · WI-Safe
      </footer>
    </div>
  );
}
