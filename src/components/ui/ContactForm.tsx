"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  ExternalLink,
} from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please enter a brief subject."),
  message: z.string().trim().min(10, "Please enter at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "fallback" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("submitting");
    setFeedback("");

    const subjectEncoded = encodeURIComponent(`[Portfolio] ${data.subject}`);
    const bodyEncoded = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );
    const fallbackUrl = `mailto:${PORTFOLIO.links.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;
    setMailtoUrl(fallbackUrl);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        mode?: string;
        message?: string;
      };

      if (response.ok && result.ok) {
        setStatus("sent");
        setFeedback(
          result.message || "Your message has been sent successfully."
        );
        reset();
        return;
      }

      if (result.mode === "unconfigured") {
        setStatus("fallback");
        setFeedback(
          result.message ||
            "Server email key is not configured yet. Click below to send via your email app."
        );
        return;
      }

      setStatus("error");
      setFeedback(
        result.message || "Could not send message. You can use the email client fallback."
      );
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while reaching the contact endpoint. Use the email app fallback below."
      );
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-all duration-200 focus:border-sky-400 focus:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-400/20";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="glass-panel rounded-3xl p-6 sm:p-8"
    >
      <div className="mb-6 flex items-center justify-between border-b border-slate-700/60 pb-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-white">
            Send a Message
          </h3>
          <p className="mt-1 text-xs text-slate-300/80">
            Submits directly via the portfolio contact API with email client fallback.
          </p>
        </div>
        <Mail className="h-5 w-5 text-sky-300" aria-hidden="true" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block font-mono-tech text-xs uppercase tracking-wider text-slate-200"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            className={cn(
              inputBase,
              errors.name ? "border-rose-400/70" : "border-slate-700/80"
            )}
            {...register("name")}
          />
          {errors.name ? (
            <p role="alert" className="mt-1.5 text-xs text-rose-400">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block font-mono-tech text-xs uppercase tracking-wider text-slate-200"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@domain.com"
            aria-invalid={Boolean(errors.email)}
            className={cn(
              inputBase,
              errors.email ? "border-rose-400/70" : "border-slate-700/80"
            )}
            {...register("email")}
          />
          {errors.email ? (
            <p role="alert" className="mt-1.5 text-xs text-rose-400">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-subject"
          className="mb-2 block font-mono-tech text-xs uppercase tracking-wider text-slate-200"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Internship, collaboration, or project inquiry"
          aria-invalid={Boolean(errors.subject)}
          className={cn(
            inputBase,
            errors.subject ? "border-rose-400/70" : "border-slate-700/80"
          )}
          {...register("subject")}
        />
        {errors.subject ? (
          <p role="alert" className="mt-1.5 text-xs text-rose-400">
            {errors.subject.message}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-2 block font-mono-tech text-xs uppercase tracking-wider text-slate-200"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about what you're building or how we can collaborate..."
          aria-invalid={Boolean(errors.message)}
          className={cn(
            inputBase,
            "resize-y",
            errors.message ? "border-rose-400/70" : "border-slate-700/80"
          )}
          {...register("message")}
        />
        {errors.message ? (
          <p role="alert" className="mt-1.5 text-xs text-rose-400">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Button type="submit" disabled={status === "submitting"} className="px-6 py-3">
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </Button>

        {mailtoUrl ? (
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-sky-300 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-200"
          >
            <span>Open in Email App</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>

      {status === "sent" ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-4 text-xs leading-relaxed text-emerald-100"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
          <p>{feedback}</p>
        </div>
      ) : null}

      {status === "fallback" ? (
        <div
          role="status"
          className="mt-5 flex flex-col gap-3 rounded-2xl border border-sky-400/35 bg-sky-400/10 p-4 text-xs leading-relaxed text-sky-100 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
            <p>{feedback}</p>
          </div>
          {mailtoUrl ? (
            <a
              href={mailtoUrl}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sky-400 px-4 py-2 font-semibold text-slate-950 transition-colors hover:bg-sky-300"
            >
              <span>Send via Email App</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-400/35 bg-rose-400/10 p-4 text-xs text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          <p>{feedback}</p>
        </div>
      ) : null}
    </form>
  );
}
