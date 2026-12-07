"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { formatPKR } from "@/lib/currency";

type Step = "cart" | "checkout" | "done";

const emptyForm = { name: "", email: "", phone: "", address: "", notes: "" };

const inputClass =
  "w-full rounded-theme-md border border-border bg-surface px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export function CartDrawer() {
  const items = useCart((s) => s.items);
  const isOpen = useCart((s) => s.isOpen);
  const setOpen = useCart((s) => s.setOpen);
  const inc = useCart((s) => s.inc);
  const dec = useCart((s) => s.dec);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);

  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [channels, setChannels] = useState<Record<string, boolean>>({});

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  function close() {
    setOpen(false);
    setTimeout(() => {
      setStep("cart");
      setError(null);
      setOrderId(null);
    }, 300);
  }

  const update =
    (key: keyof typeof emptyForm) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (items.length === 0) return;

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({ name: i.name, qty: i.qty })),
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(
          json.error ?? "Something went wrong. Please try again.",
        );
      }

      setOrderId(json.id);
      setChannels(json.channels);
      clear();
      setForm(emptyForm);
      setStep("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-60 bg-dark/60 backdrop-blur-sm"
          />

          <motion.aside
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-70 flex h-full w-full max-w-md flex-col bg-background shadow-soft"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <p className="font-display text-2xl text-foreground">
                  {step === "checkout" ? "Your details" : "Your order"}
                </p>
                <p className="text-xs text-muted">
                  {items.reduce((s, i) => s + i.qty, 0)} item(s)
                </p>
              </div>
              <button
                onClick={close}
                aria-label="Close cart"
                className="rounded-full p-2 text-foreground hover:bg-surface"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Done */}
            {step === "done" && orderId && (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-4xl text-secondary-foreground">
                  ✓
                </div>
                <h3 className="mt-6 font-display text-3xl text-foreground">
                  Order placed!
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Order ID:{" "}
                  <span className="font-semibold text-foreground">
                    {orderId}
                  </span>
                </p>
                <ul className="mt-6 space-y-2 text-left text-sm">
                  <StatusRow
                    ok={!!channels.customerEmail}
                    text="Confirmation email sent"
                  />
                  <StatusRow
                    ok={!!channels.customerWhatsApp}
                    text="WhatsApp confirmation sent"
                  />
                </ul>
                <button
                  onClick={close}
                  className="mt-8 rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  Back to menu
                </button>
              </div>
            )}

            {/* Cart */}
            {step === "cart" && (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-6">
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                      <ShoppingBag className="h-12 w-12 text-muted" />
                      <p className="mt-4 text-muted">Your cart is empty.</p>
                    </div>
                  ) : (
                    <ul className="space-y-4">
                      {items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-center gap-4 rounded-theme-md border border-border bg-surface p-4"
                        >
                          <div className="flex h-12 w-12 items-center justify-center rounded-theme-md bg-background text-2xl">
                            {item.emoji}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-foreground">
                              {item.name}
                            </p>
                            <p className="text-sm text-primary">
                              {formatPKR(item.price * item.qty)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => dec(item.name)}
                              aria-label="Decrease"
                              className="rounded-full border border-border p-1.5 hover:bg-background"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center font-semibold">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => inc(item.name)}
                              aria-label="Increase"
                              className="rounded-full border border-border p-1.5 hover:bg-background"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => remove(item.name)}
                              aria-label="Remove"
                              className="ml-1 rounded-full p-1.5 text-muted hover:text-primary"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="border-t border-border px-6 py-5">
                  <div className="mb-4 flex justify-between text-lg font-semibold text-foreground">
                    <span>Total</span>
                    <span>{formatPKR(total)}</span>
                  </div>
                  <button
                    onClick={() => setStep("checkout")}
                    disabled={items.length === 0}
                    className="w-full rounded-full bg-primary py-4 font-semibold text-primary-foreground shadow-glow transition hover:bg-primary-hover disabled:opacity-50"
                  >
                    Checkout
                  </button>
                </div>
              </>
            )}

            {/* Checkout form */}
            {step === "checkout" && (
              <form
                onSubmit={submit}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
                  <Field label="Full name">
                    <input
                      required
                      className={inputClass}
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Jane Doe"
                    />
                  </Field>
                  <Field label="Email">
                    <input
                      required
                      type="email"
                      className={inputClass}
                      value={form.email}
                      onChange={update("email")}
                      placeholder="you@gmail.com"
                    />
                  </Field>
                  <Field label="WhatsApp number">
                    <input
                      required
                      type="tel"
                      className={inputClass}
                      value={form.phone}
                      onChange={update("phone")}
                      placeholder="+92 300 1234567"
                    />
                  </Field>
                  <Field label="Delivery address">
                    <textarea
                      required
                      rows={2}
                      className={inputClass}
                      value={form.address}
                      onChange={update("address")}
                      placeholder="House #, street, area, city"
                    />
                  </Field>
                  <Field label="Special requests">
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={form.notes}
                      onChange={update("notes")}
                      placeholder="Allergies, spice level…"
                    />
                  </Field>

                  {error && <p className="text-sm text-primary">{error}</p>}
                </div>

                <div className="border-t border-border px-6 py-5">
                  <div className="mb-4 flex justify-between text-lg font-semibold text-foreground">
                    <span>Total</span>
                    <span>${total}</span>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="rounded-full border border-border px-6 py-4 font-semibold text-foreground hover:bg-surface"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 rounded-full bg-primary py-4 font-semibold text-primary-foreground shadow-glow transition hover:bg-primary-hover disabled:opacity-60"
                    >
                      {submitting ? "Placing order…" : "Place order"}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

function StatusRow({ ok, text }: { ok: boolean; text: string }) {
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
        {ok ? text : `${text} (failed)`}
      </span>
    </li>
  );
}
