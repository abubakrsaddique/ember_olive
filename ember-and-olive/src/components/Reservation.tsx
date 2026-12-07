"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { restaurant } from "@/content/restaurant";
import { reservationSchema } from "@/lib/reservation";
import { SectionHeading } from "./SectionHeading";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "19:00",
  guests: "2",
  notes: "",
};

type FormState = typeof initialForm;

type Result = {
  id: string;
  channels: {
    customerEmail: boolean;
    customerWhatsApp: boolean;
    ownerEmail: boolean;
    ownerWhatsApp: boolean;
  };
};

const inputClass =
  "w-full rounded-theme-md border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export function Reservation() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const update =
    (key: keyof FormState) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Client-side validation (same schema jo server par chalta hai)
    const parsed = reservationSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    setError(null);
    setStatus("sending");

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const json = await res.json();

      if (!res.ok || !json.ok) {
        throw new Error(
          json.error ?? "Something went wrong. Please try again.",
        );
      }

      setResult({ id: json.id, channels: json.channels });
      setStatus("done");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
      setStatus("idle");
    }
  }

  return (
    <section id="reserve" className="scroll-mt-24 bg-background py-32">
      <div className="mx-auto grid max-w-300 gap-16 px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Reservations"
            title="Save your table"
            align="left"
          />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Plan your evening with us. For parties larger than eight, please
            call us directly.
          </p>

          <div className="mt-10 space-y-6">
            <InfoRow label="Call us" value={restaurant.phone} />
            <InfoRow label="Email" value={restaurant.email} />
            <InfoRow label="Visit" value={restaurant.address} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                Opening hours
              </p>
              <ul className="mt-2 space-y-1">
                {restaurant.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between gap-8 border-b border-border py-2 text-sm"
                  >
                    <span className="text-foreground">{h.day}</span>
                    <span className="text-muted">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative rounded-theme-lg border border-border bg-surface p-8 shadow-soft md:p-10">
          <AnimatePresence mode="wait">
            {status === "done" && result ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex min-h-105 flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 15,
                    delay: 0.1,
                  }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-4xl text-secondary-foreground"
                >
                  ✓
                </motion.div>

                <h3 className="mt-6 font-display text-3xl text-foreground">
                  Your table is reserved!
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Reservation ID:{" "}
                  <span className="font-semibold text-foreground">
                    {result.id}
                  </span>
                </p>

                <p className="mt-4 text-muted">
                  {form.guests} guests · {form.date} at {form.time}
                </p>

                <ul className="mt-6 space-y-2 text-left text-sm">
                  <Status
                    ok={result.channels.customerEmail}
                    text={`Confirmation email sent to ${form.email}`}
                  />
                  <Status
                    ok={result.channels.customerWhatsApp}
                    text={`WhatsApp confirmation sent to ${form.phone}`}
                  />
                </ul>

                <button
                  onClick={() => {
                    setForm(initialForm);
                    setResult(null);
                    setStatus("idle");
                  }}
                  className="mt-8 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground hover:bg-background"
                >
                  Make another booking
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                exit={{ opacity: 0 }}
                className="grid gap-5 sm:grid-cols-2"
              >
                <Field label="Full name" className="sm:col-span-2">
                  <input
                    className={inputClass}
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Jane Doe"
                  />
                </Field>
                <Field label="Email">
                  <input
                    type="email"
                    className={inputClass}
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@email.com"
                  />
                </Field>
                <Field label="WhatsApp number">
                  <input
                    type="tel"
                    className={inputClass}
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+92 300 1234567"
                  />
                </Field>
                <Field label="Date">
                  <input
                    type="date"
                    className={inputClass}
                    value={form.date}
                    onChange={update("date")}
                  />
                </Field>
                <Field label="Time">
                  <input
                    type="time"
                    className={inputClass}
                    value={form.time}
                    onChange={update("time")}
                  />
                </Field>
                <Field label="Guests" className="sm:col-span-2">
                  <select
                    className={inputClass}
                    value={form.guests}
                    onChange={update("guests")}
                  >
                    {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Special requests" className="sm:col-span-2">
                  <textarea
                    rows={3}
                    className={inputClass}
                    value={form.notes}
                    onChange={update("notes")}
                    placeholder="Allergies, celebrations, seating preference…"
                  />
                </Field>

                {error && (
                  <p className="text-sm text-primary sm:col-span-2">{error}</p>
                )}

                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-full bg-primary py-4 font-semibold text-primary-foreground shadow-glow transition hover:bg-primary-hover disabled:opacity-60 sm:col-span-2"
                >
                  {status === "sending" ? "Booking…" : "Confirm reservation"}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
        {label}
      </p>
      <p className="mt-1 text-lg text-foreground">{value}</p>
    </div>
  );
}

function Status({ ok, text }: { ok: boolean; text: string }) {
  return (
    <li className="flex items-center gap-3">
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${
          ok ? "bg-secondary text-secondary-foreground" : "bg-border text-muted"
        }`}
      >
        {ok ? "✓" : "–"}
      </span>
      <span className={ok ? "text-foreground" : "text-muted"}>
        {ok ? text : `${text.split(" to ")[0]} could not be sent`}
      </span>
    </li>
  );
}
