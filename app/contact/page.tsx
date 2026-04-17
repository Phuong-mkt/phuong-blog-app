"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />

      <section className="pt-40 pb-16 px-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="roman-marker">IV</span>
          <h1 className="font-body text-xs tracking-widest3 uppercase">Contact</h1>
          <p className="font-display italic text-ink/50 text-lg mt-2">
            Say hello, ask a question, or share what you&apos;re working on.
          </p>
        </div>
        <div className="border-t border-ink/10" />
      </section>

      <section className="px-8 max-w-2xl mx-auto pb-32 pt-8">
        {status === "sent" ? (
          <div className="text-center py-16">
            <p className="font-display text-2xl font-light text-ink/70">Message received.</p>
            <p className="font-body text-sm text-ink/40 mt-3">I&apos;ll get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {[
              { id: "name", label: "Name", type: "text", required: true },
              { id: "email", label: "Email", type: "email", required: true },
            ].map(({ id, label, type, required }) => (
              <div key={id} className="space-y-2">
                <label
                  htmlFor={id}
                  className="block font-body text-xs tracking-widest uppercase text-ink/40"
                >
                  {label}
                </label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  required={required}
                  className="w-full bg-transparent border-b border-ink/20 py-2 font-body text-sm text-ink placeholder:text-ink/20 focus:outline-none focus:border-ink transition-colors"
                />
              </div>
            ))}

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="block font-body text-xs tracking-widest uppercase text-ink/40"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                className="w-full bg-transparent border-b border-ink/20 py-2 font-body text-sm text-ink placeholder:text-ink/20 focus:outline-none focus:border-ink transition-colors resize-none"
              />
            </div>

            {status === "error" && (
              <p className="font-body text-xs text-red-500">
                Something went wrong. Please email me directly at phuongvumkt97@gmail.com
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="font-body text-xs tracking-widest3 uppercase border border-ink/20 px-8 py-3 hover:border-ink/60 hover:bg-ink hover:text-paper transition-all disabled:opacity-40"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </section>

      <Footer />
    </div>
  );
}
