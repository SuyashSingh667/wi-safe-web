"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import SeasonPicker from "@/components/SeasonPicker";
import CopyEmail from "@/components/CopyEmail";
import Reveal from "@/components/Reveal";

const CONTACT_EMAIL = "456aayushsharma@gmail.com";
const CONTACT_PHONE = "8384001631";

const TOPICS = [
  { id: "pilot", label: "Early Access & Pilot" },
  { id: "architecture", label: "Architecture & Security" },
  { id: "partnership", label: "Enterprise / University" },
  { id: "general", label: "General Inquiry" },
] as const;

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>("pilot");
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
    setTopic("pilot");
    setMessage("");
    setSubmitted(false);
  };

  const selectedTopicLabel =
    TOPICS.find((t) => t.id === topic)?.label ?? topic;

  return (
      <div className="relative min-h-screen flex flex-col">
        {/* Top Bar */}
        <header className="relative z-50 px-6 sm:px-10 md:px-14 py-6 flex items-center justify-between max-w-7xl mx-auto w-full">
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

        {/* Editorial Asymmetric Split */}
        <main className="relative z-10 flex-1 flex items-center px-6 sm:px-10 md:px-14 py-8 md:py-12">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column — Oversized Typography & Direct Specs */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <Reveal>
                  <p className="font-mono text-xs uppercase tracking-[0.28em] text-ice-400 mb-4">
                    01 · Direct Channel
                  </p>
                </Reveal>
                <Reveal delay={60}>
                  <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.96]">
                    Let&apos;s talk
                    <br />
                    <span className="text-ice-400">network trust.</span>
                  </h1>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-6 text-sm sm:text-base text-ice-300 max-w-md leading-relaxed">
                    Exploring WI-Safe by Vendici Studios for consumer
                    protection, campus/hotel rollouts, or mobile SDK
                    integration? Reach out directly.
                  </p>
                </Reveal>
              </div>

              {/* Hairline-ruled Metadata Rows */}
              <Reveal delay={180}>
                <div className="border-t border-ink-3/80 divide-y divide-ink-3/80 text-sm">
                  <div className="py-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ice-400">
                      Email
                    </span>
                    <div className="flex items-center gap-3">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        data-cursor="hover"
                        className="font-mono text-ice-100 hover:text-ice-50 underline underline-offset-4 decoration-ice-500/50"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      <CopyEmail
                        email={CONTACT_EMAIL}
                        className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border border-ice-600/50 text-ice-200 hover:border-ice-300 hover:text-ice-50 transition-colors"
                      >
                        Copy
                      </CopyEmail>
                    </div>
                  </div>

                  <div className="py-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ice-400">
                      Phone
                    </span>
                    <a
                      href={`tel:${CONTACT_PHONE}`}
                      data-cursor="hover"
                      className="font-mono text-ice-100 hover:text-ice-50 underline underline-offset-4 decoration-ice-500/50"
                    >
                      {CONTACT_PHONE}
                    </a>
                  </div>

                  <div className="py-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ice-400">
                      Platforms
                    </span>
                    <span className="font-mono text-xs text-ice-200">
                      Android · iOS · Protected DNS
                    </span>
                  </div>

                  <div className="py-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ice-400">
                      Response
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Within 24 hours
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column — Borderless Hairline-Ruled Form */}
            <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-ink-3/60">
              {submitted ? (
                <div className="py-12 space-y-6">
                  <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Message Prepared
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ice-50">
                    Ready to send, {name}.
                  </h2>
                  <p className="text-sm sm:text-base text-ice-300 max-w-lg leading-relaxed">
                    Your inquiry under{" "}
                    <span className="text-ice-100 font-medium">
                      {selectedTopicLabel}
                    </span>{" "}
                    is formatted. Launch your mail client to deliver it
                    directly, or compose another note.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `[WI-Safe: ${selectedTopicLabel}] ${name}`
                      )}&body=${encodeURIComponent(
                        `From: ${name} (${email})\n\n${message}`
                      )}`}
                      data-cursor="hover"
                      className="frost-btn frost-btn--primary"
                    >
                      Open in Mail App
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
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="group border-b border-ink-3 focus-within:border-ice-200 transition-colors pb-2">
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.22em] text-ice-400 mb-2"
                      >
                        01 · Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full bg-transparent text-base text-ice-50 placeholder:text-ice-500/60 focus:outline-none"
                      />
                    </div>

                    <div className="group border-b border-ink-3 focus-within:border-ice-200 transition-colors pb-2">
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.22em] text-ice-400 mb-2"
                      >
                        02 · Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="w-full bg-transparent text-base text-ice-50 placeholder:text-ice-500/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Interactive Topic Selector Pills */}
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-ice-400 mb-3">
                      03 · Topic
                    </span>
                    <div
                      className="flex flex-wrap gap-2"
                      role="radiogroup"
                      aria-label="Topic"
                    >
                      {TOPICS.map((item) => {
                        const active = topic === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setTopic(item.id)}
                            data-cursor="hover"
                            className={`px-4 py-2 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${
                              active
                                ? "bg-ice-100 text-ink-0 border-ice-50"
                                : "bg-transparent text-ice-300 border-ink-3 hover:border-ice-500 hover:text-ice-50"
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="group border-b border-ink-3 focus-within:border-ice-200 transition-colors pb-2">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.22em] text-ice-400 mb-2"
                    >
                      04 · Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your network environment, platform target, or question..."
                      className="w-full bg-transparent text-base text-ice-50 placeholder:text-ice-500/60 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      data-cursor="hover"
                      data-magnetic
                      className="frost-btn frost-btn--primary"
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
                    <span className="font-mono text-[11px] text-ice-400">
                      Direct · Encrypted Mailto Fallback
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </main>

        <footer className="relative z-10 px-6 sm:px-10 md:px-14 py-6 max-w-7xl mx-auto w-full text-[11px] uppercase tracking-[0.25em] text-ice-400">
          © 2026 Vendici Studios · WI-Safe Network Security &amp; Intelligence.
        </footer>
      </div>
  );
}
