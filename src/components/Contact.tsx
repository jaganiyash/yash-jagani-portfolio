"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const CONTACT_CHANNELS = [
  {
    id: "email",
    label: "Email",
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
    icon: Mail,
    external: false,
  },
  {
    id: "phone",
    label: "Phone",
    value: SITE_CONFIG.phone,
    href: SITE_CONFIG.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/yashjagani2906",
    href: SITE_CONFIG.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/jaganiyash",
    href: SITE_CONFIG.github,
    icon: Github,
    external: true,
  },
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "error" | "opened_mailto"
  >("idle");
  const [mailtoPreview, setMailtoPreview] = useState<string>("");

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message =
        "Please enter a brief message (at least 10 characters).";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      return;
    }

    const subject = `Portfolio Inquiry from ${form.name.trim()}`;
    const body = [
      `Hi Yash,`,
      ``,
      form.message.trim(),
      ``,
      `---`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
    ].join("\n");

    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setMailtoPreview(mailtoUrl);
    setStatus("opened_mailto");

    window.location.href = mailtoUrl;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-blue-600/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Get In Touch"
          title="Let's Connect!"
          headingId="contact-heading"
          description="Have an opportunity, project idea or just want to connect? Feel free to reach out. I'd love to hear from you!"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact details column */}
          <div className="space-y-4 lg:col-span-5">
            {CONTACT_CHANNELS.map((channel, idx) => {
              const Icon = channel.icon;
              return (
                <Reveal key={channel.id} delay={idx * 0.05}>
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="surface-card surface-card-hover group flex items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-blue-300 transition-colors group-hover:border-blue-400/35 group-hover:bg-blue-500/10 group-hover:text-blue-200">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                          {channel.label}
                        </p>
                        <p className="mt-0.5 truncate text-sm font-medium text-slate-100 sm:text-[15px]">
                          {channel.value}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
              );
            })}
          </div>

          {/* Contact form column (honest mailto fallback) */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-100">
                  Send a Message
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  No backend server is attached to this static portfolio, so submitting this form validates your input and opens your default email client pre-addressed to{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-blue-300 underline decoration-blue-400/40 underline-offset-4 hover:text-blue-200"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className="w-full rounded-xl border border-white/[0.1] bg-[#060913]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-400/20"
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className="w-full rounded-xl border border-white/[0.1] bg-[#060913]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-400/20"
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className="w-full resize-y rounded-xl border border-white/[0.1] bg-[#060913]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-400/20"
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {status === "error" ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Please fix the highlighted fields before continuing.</span>
                  </div>
                ) : null}

                {status === "opened_mailto" ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium">
                        Your email draft is ready in your mail app.
                      </p>
                      <p className="mt-1 text-xs text-emerald-200/80">
                        If your email client didn&apos;t open automatically,{" "}
                        <a
                          href={mailtoPreview}
                          className="underline underline-offset-4 hover:text-white"
                        >
                          click here to launch the draft
                        </a>{" "}
                        or email{" "}
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="underline underline-offset-4 hover:text-white"
                        >
                          {SITE_CONFIG.email}
                        </a>{" "}
                        directly.
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3 text-sm font-medium text-white shadow-[0_8px_28px_-10px_rgba(96,165,250,0.5)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/80 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>
                  <span className="font-mono text-xs text-slate-500">
                    Direct mailto fallback
                  </span>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
