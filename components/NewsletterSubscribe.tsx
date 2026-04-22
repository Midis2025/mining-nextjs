"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Button from "./ui/Button";
import Container from "./ui/Container";
import Input from "./ui/Input";
import { submitNewsletter } from "@/app/actions/forms";
import { toast } from "sonner";

export default function NewsletterSubscribe() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("email", email);

    const result = await submitNewsletter(formData);

    if (result.success) {
      toast.success(result.message);
      setName("");
      setEmail("");
    } else {
      toast.error(result.message);
    }
    
    setIsSubmitting(false);
  };

  return (
    <section id="newsletter" className="bg-brand-navy relative w-full overflow-hidden py-20">
      {/* Subtle radial gold glow from top-centre */}
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-brand-gold absolute top-0 left-1/2 aspect-square w-[200%] max-w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-[100px]" />
      </div>

      <Container className="relative z-10">
        {/* Icon + gold divider */}
        <div className="mb-6 flex flex-col items-center gap-3">
          <div className="border-brand-gold/30 bg-brand-gold/10 flex size-12 items-center justify-center rounded-full border">
            <Mail className="text-brand-gold size-5" />
          </div>
          <div className="bg-brand-gold h-px w-16" />
        </div>

        <p className="text-brand-gold mb-2 text-center text-xs font-bold tracking-[0.3em] uppercase">
          Stay Informed
        </p>
        <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-white uppercase md:text-4xl">
          Subscribe to Our Latest News &amp; Updates
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            variant="underline"
            inputSize="lg"
            className="border-white/20 text-white placeholder:text-white/40 sm:flex-1"
          />

          <Input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Your E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            variant="underline"
            inputSize="lg"
            className="border-white/20 text-white placeholder:text-white/40 sm:flex-1"
          />

          <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full shrink-0 sm:w-auto">
            {isSubmitting ? "Subscribing..." : "Submit Now"}
          </Button>
        </form>

        <div className="mt-8 flex justify-center">
          <Link
            href="/newsletter"
            className="hover:text-brand-gold inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-white/50 uppercase transition-colors"
          >
            Browse all newsletters <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
