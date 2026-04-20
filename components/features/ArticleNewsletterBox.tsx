"use client";

import { useState, type FormEvent } from "react";
import { Mail, ArrowRight } from "lucide-react";

export default function ArticleNewsletterBox() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <div className="mt-6 rounded-lg bg-brand-ink p-6">
      <Mail className="size-6 text-white" />

      <h3 className="mt-4 text-lg font-bold text-white">Crux Morning Brief</h3>

      <p className="mt-2 text-sm leading-relaxed text-gray-400">
        Institutional grade mining analysis delivered directly to your inbox every morning.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 rounded bg-white/10 px-3 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-gold"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex size-10 shrink-0 items-center justify-center rounded bg-brand-gold text-white transition-colors hover:bg-brand-sand disabled:opacity-60"
          aria-label="Subscribe"
        >
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
