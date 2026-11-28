"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import SeasonPicker from "@/components/SeasonPicker";
import CopyEmail from "@/components/CopyEmail";

const CONTACT_EMAIL = "456aayushsharma@gmail.com";
const CONTACT_PHONE = "8384001631";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="relative z-50 px-6 sm:px-10 md:px-14 py-6 flex items-center justify-between max-w-6xl mx-auto w-full">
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

        <SeasonPicker />
      </header>

      {/* Single Centered Aesthetic Box */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-xl rounded-3xl bg-[#071122]/80 backdrop-blur-xl border border-ice-300/20 p-7 sm:p-10 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.75)]">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.26em] text-ice-400 mb-2">
              Vendici Studios · WI-Safe
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-ice-50">
              Contact Us
            </h1>
            <p className="mt-2 text-sm text-ice-300 leading-relaxed">
              Have a question or want to collaborate? Send a quick note below.
            </p>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Message Ready
              </div>
              <h2 className="text-2xl font-semibold text-ice-50">
                Thanks, {name}.
              </h2>
              <p className="text-sm text-ice-300 max-w-sm mx-auto leading-relaxed">
                Your note is ready. Open your mail app to send it directly to{" "}
                <span className="text-ice-100">{CONTACT_EMAIL}</span>.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    `[WI-Safe] Message from ${name}`
                  )}&body=${encodeURIComponent(
                    `From: ${name} (${email})\n\n${message}`
                  )}`}
                  data-cursor="hover"
                  className="frost-btn frost-btn--primary"
                >
                  Open Mail App
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  data-cursor="hover"
                  className="frost-btn"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] uppercase tracking-[0.2em] text-ice-400 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-ink-0/65 border border-ice-500/20 px-3.5 py-2.5 text-sm text-ice-50 placeholder:text-ice-400/55 focus:outline-none focus:border-ice-300 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] uppercase tracking-[0.2em] text-ice-400 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-ink-0/65 border border-ice-500/20 px-3.5 py-2.5 text-sm text-ice-50 placeholder:text-ice-400/55 focus:outline-none focus:border-ice-300 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] uppercase tracking-[0.2em] text-ice-400 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded-xl bg-ink-0/65 border border-ice-500/20 px-3.5 py-2.5 text-sm text-ice-50 placeholder:text-ice-400/55 focus:outline-none focus:border-ice-300 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                data-cursor="hover"
                data-magnetic
                className="w-full frost-btn frost-btn--primary justify-center"
              >
                Send Message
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

          {/* Minimal Direct Contact Strip inside the same box */}
          <div className="mt-7 pt-5 border-t border-ice-500/15 flex flex-wrap items-center justify-between gap-3 text-xs text-ice-300">
            <div className="flex items-center gap-2.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                data-cursor="hover"
                className="hover:text-ice-50 transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
              <CopyEmail
                email={CONTACT_EMAIL}
                className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-ice-500/35 text-ice-200 hover:border-ice-300 hover:text-ice-50 transition-colors"
              >
                Copy
              </CopyEmail>
            </div>
            <a
              href={`tel:${CONTACT_PHONE}`}
              data-cursor="hover"
              className="hover:text-ice-50 transition-colors"
            >
              {CONTACT_PHONE}
            </a>
          </div>
        </div>
      </main>

      <footer className="relative z-10 px-6 sm:px-10 md:px-14 py-5 text-center text-[11px] uppercase tracking-[0.25em] text-ice-300/80">
        © 2026 Vendici Studios · WI-Safe
      </footer>
    </div>
  );
}
