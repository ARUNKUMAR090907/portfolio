"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2, AlertCircle, Loader2, Mail } from "lucide-react";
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
  const [status, setStatus] = useState<"idle" | "submitting" | "ready" | "error">("idle");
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
    try {
      const subjectEncoded = encodeURIComponent(`[Portfolio] ${data.subject}`);
      const bodyEncoded = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
      );
      const url = `mailto:${PORTFOLIO.links.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;
      setMailtoUrl(url);
      setStatus("ready");
      window.location.assign(url);
      reset();
    } catch {
      setStatus("error");
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-all duration-200 focus:border-cyan-400 focus:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-cyan-400/20";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="glass-panel rounded-3xl p-6 sm:p-8"
    >
      <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-white">
            Send a Message
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Frontend-only form — opens a pre-filled draft in your email client.
          </p>
        </div>
        <Mail className="h-5 w-5 text-cyan-300" aria-hidden="true" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block font-mono-tech text-xs uppercase tracking-wider text-slate-300"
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
              errors.name ? "border-rose-400/70" : "border-slate-800"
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
            className="mb-2 block font-mono-tech text-xs uppercase tracking-wider text-slate-300"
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
              errors.email ? "border-rose-400/70" : "border-slate-800"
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
          className="mb-2 block font-mono-tech text-xs uppercase tracking-wider text-slate-300"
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
            errors.subject ? "border-rose-400/70" : "border-slate-800"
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
          className="mb-2 block font-mono-tech text-xs uppercase tracking-wider text-slate-300"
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
            errors.message ? "border-rose-400/70" : "border-slate-800"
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
              <span>Preparing Draft...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Compose Email</span>
            </>
          )}
        </Button>

        {PORTFOLIO.links.emailIsPlaceholder ? (
          <span className="font-mono-tech text-[11px] text-slate-400">
            Placeholder email configured ({PORTFOLIO.links.email})
          </span>
        ) : null}
      </div>

      {status === "ready" && mailtoUrl ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-cyan-400/35 bg-cyan-400/10 p-4 text-xs leading-relaxed text-cyan-100"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <div>
            <p className="font-medium">
              Email draft prepared for your mail client.
            </p>
            <p className="mt-1 text-cyan-200/80">
              If your email app did not open automatically,{" "}
              <a
                href={mailtoUrl}
                className="underline decoration-cyan-300 underline-offset-4 hover:text-white"
              >
                click here to open the draft
              </a>
              .
            </p>
          </div>
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-400/35 bg-rose-400/10 p-4 text-xs text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          <p>
            Unable to launch your email client. Please reach out via LinkedIn or GitHub.
          </p>
        </div>
      ) : null}
    </form>
  );
}
