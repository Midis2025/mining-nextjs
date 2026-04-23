"use client";

import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import Button from "./Button";
import { submitNewsletter } from "@/app/actions/forms";
import { toast } from "sonner";

export default function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [selections, setSelections] = useState({
    corporateNews: true,
    magazine: true,
    dailyNews: true,
    weeklyNews: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !agreedToTerms) return;

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("email", email);
    formData.append("corporateNews", String(selections.corporateNews));
    formData.append("magazine", String(selections.magazine));
    formData.append("dailyNews", String(selections.dailyNews));
    formData.append("weeklyNews", String(selections.weeklyNews));

    const result = await submitNewsletter(formData);

    if (result.success) {
      toast.success(result.message);
      setEmail("");
      setAgreedToTerms(false);
    } else {
      toast.error(result.message);
    }
    
    setIsSubmitting(false);
  };

  const toggleSelection = (key: keyof typeof selections) => {
    setSelections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-brand-navy relative mb-8 overflow-hidden rounded-sm p-8">
      {/* Subtle gold glow top-right */}
      <div className="bg-brand-gold pointer-events-none absolute -top-8 -right-8 size-40 rounded-full opacity-10 blur-3xl" />

      {/* Gold top accent bar */}
      <div className="bg-brand-gold mb-6 h-0.5 w-10" />

      <div className="mb-4 flex justify-center">
        <div className="border-brand-gold/30 bg-brand-gold/10 flex size-12 items-center justify-center rounded-full border">
          <Mail className="text-brand-gold size-5" />
        </div>
      </div>

      <h3 className="mb-1 text-center text-lg font-extrabold tracking-tight text-white uppercase">
        Daily Newsletter
      </h3>
      <p className="mb-6 text-center text-sm text-white/50">
        Get the top mining stories delivered to your inbox.
      </p>

      <form onSubmit={handleSubscribe} className="space-y-4">
        <input
          type="email"
          name="sidebar-email"
          autoComplete="email"
          placeholder="Enter your e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="focus-visible:ring-brand-gold w-full rounded-sm border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus-visible:ring-1 focus-visible:outline-none"
        />
        <Button type="submit" variant="primary" size="md" className="w-full" disabled={!agreedToTerms || isSubmitting}>
          {isSubmitting ? "Subscribing..." : "Subscribe Now"}
        </Button>

        {/* Subscription Options */}
        <div className="space-y-3 pt-4">
          {[
            { id: "corporateNews", label: "Corporate News" },
            { id: "magazine", label: "Magazine" },
            { id: "dailyNews", label: "Daily Newsletter" },
            { id: "weeklyNews", label: "Weekly Newsletter" },
          ].map((option) => (
            <label key={option.id} className="flex cursor-pointer items-center gap-3 text-xs font-medium text-white transition-colors hover:text-white">
              <input
                type="checkbox"
                checked={selections[option.id as keyof typeof selections]}
                onChange={() => toggleSelection(option.id as keyof typeof selections)}
                className="accent-brand-gold size-4 rounded-sm border-white/20 bg-white/5"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>

        <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs text-white">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="accent-brand-gold mt-0.5"
          />
          <span>I agree to the terms &amp; conditions</span>
        </label>
      </form>
    </div>
  );
}
