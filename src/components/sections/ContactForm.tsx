"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/Button";

const CAMPAIGN_TYPES = [
  "Influencer campaign",
  "UGC production",
  "Product launch",
  "Brand awareness",
  "Always-on social",
  "Something else",
];

const BUDGETS = ["Under $5K", "$5K–$10K", "$10K–$25K", "$25K+"];

type Fields = {
  name: string; brand: string; email: string;
  type: string; budget: string; message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", brand: "", email: "", type: "", budget: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Tell us who you are.";
  if (!f.brand.trim()) e.brand = "Which brand is this for?";
  if (!f.email.trim()) e.email = "We need an address to reply to.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = "That address does not look right.";
  if (!f.type) e.type = "Pick the closest one.";
  if (!f.budget) e.budget = "A range is enough.";
  if (f.message.trim().length < 12) e.message = "A sentence or two about the problem, please.";
  return e;
}

/**
 * Demo form. It validates, shows progress and confirms — and deliberately
 * sends nothing anywhere. Wire `onSubmit` to a real endpoint to go live.
 */
export function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const liveRef = useRef<HTMLParagraphElement>(null);

  const set = (k: keyof Fields) => (v: string) => {
    setValues((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      // Wait for React to paint the invalid state before moving focus to it.
      const firstKey = (["name", "brand", "email", "type", "budget", "message"] as const).find((k) => found[k]);
      requestAnimationFrame(() => {
        const el =
          document.getElementById(firstKey ?? "") ??
          document.querySelector<HTMLElement>(`input[name="${firstKey}"]`);
        el?.focus();
      });
      return;
    }
    setState("sending");
    // No network call: this is a frontend demo.
    await new Promise((r) => setTimeout(r, 1500));
    setState("sent");
  };

  if (state === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="border border-[var(--rule)] bg-[var(--panel)] p-8 md:p-12"
        role="status"
      >
        <motion.svg
          viewBox="0 0 48 48"
          className="size-12 text-[color:var(--signal)]"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        >
          <motion.circle
            cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ delay: 0.15, duration: 0.7, ease: "easeInOut" }}
          />
          <motion.path
            d="M14 25l7 7 14-15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ delay: 0.5, duration: 0.45, ease: "easeOut" }}
          />
        </motion.svg>

        <h2 className="u-display mt-7 text-[clamp(1.8rem,4vw,2.8rem)]">Brief received</h2>
        <p className="u-body mt-4">
          Thanks, {values.name.split(" ")[0] || "there"} — your campaign brief is with us. A producer
          replies within two working days, usually with questions before a proposal.
        </p>
        <p className="mt-6 text-[0.75rem] text-[color:var(--grey)]">
          This is a demo build, so nothing was actually sent.
        </p>
        <button
          type="button"
          onClick={() => { setValues(empty); setState("idle"); }}
          className="mt-8 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[color:var(--bone)] underline underline-offset-4 transition-colors hover:text-[color:var(--signal)]"
        >
          Send another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
      <Field id="name" label="Your name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="name" />
      <Field id="brand" label="Brand" value={values.brand} onChange={set("brand")} error={errors.brand} autoComplete="organization" />
      <Field id="email" label="Email" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" className="sm:col-span-2" />

      <Choice
        legend="Campaign type"
        name="type"
        options={CAMPAIGN_TYPES}
        value={values.type}
        onChange={set("type")}
        error={errors.type}
        className="sm:col-span-2"
      />

      <Choice
        legend="Budget range"
        name="budget"
        options={BUDGETS}
        value={values.budget}
        onChange={set("budget")}
        error={errors.budget}
        className="sm:col-span-2"
      />

      <Field
        id="message"
        label="What are you trying to do?"
        value={values.message}
        onChange={set("message")}
        error={errors.message}
        textarea
        className="sm:col-span-2"
      />

      <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
        <Button type="submit" disabled={state === "sending"} arrow={state !== "sending"}>
          {state === "sending" ? "Sending…" : "Send the brief"}
        </Button>
        <p className="text-[0.74rem] text-[color:var(--grey)]">
          Demo form — nothing is transmitted or stored.
        </p>
      </div>

      <p ref={liveRef} aria-live="polite" className="sr-only">
        {state === "sending" ? "Sending your brief" : ""}
      </p>
    </form>
  );
}

function Field({
  id, label, value, onChange, error, textarea, type = "text", className = "", autoComplete,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void;
  error?: string; textarea?: boolean; type?: string; className?: string; autoComplete?: string;
}) {
  const invalid = Boolean(error);
  const common = {
    id,
    value,
    "aria-invalid": invalid,
    "aria-describedby": invalid ? `${id}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    className:
      "peer w-full border-b bg-transparent pb-3 pt-2 text-[1rem] outline-none transition-colors duration-300 placeholder:text-transparent focus:border-[var(--signal)] " +
      (invalid ? "border-[var(--signal)]" : "border-[var(--rule-strong)]"),
    placeholder: label,
    autoComplete,
  };

  return (
    <div className={className}>
      <label htmlFor={id} className="u-meta mb-1 block text-[0.62rem]">
        {label}
      </label>
      {textarea ? (
        <textarea {...common} rows={4} className={`${common.className} resize-y`} />
      ) : (
        <input {...common} type={type} />
      )}
      <AnimatePresence>
        {invalid && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-[0.76rem] text-[color:var(--signal)]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Choice({
  legend, name, options, value, onChange, error, className = "",
}: {
  legend: string; name: string; options: string[]; value: string;
  onChange: (v: string) => void; error?: string; className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className="u-meta mb-3 text-[0.62rem]">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o;
          return (
            <label
              key={o}
              className={`cursor-pointer rounded-full border px-4 py-2.5 text-[0.78rem] transition-colors duration-300 ${
                on
                  ? "border-[var(--signal)] bg-[var(--signal)] text-[color:var(--signal-ink)]"
                  : "border-[var(--rule-strong)] text-[color:var(--bone-dim)] hover:border-[var(--bone)] hover:text-[color:var(--bone)]"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={o}
                checked={on}
                onChange={() => onChange(o)}
                aria-describedby={error ? `${name}-error` : undefined}
                className="sr-only"
              />
              {o}
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-[0.76rem] text-[color:var(--signal)]">{error}</p>
      )}
    </fieldset>
  );
}
