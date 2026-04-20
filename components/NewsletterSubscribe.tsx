"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Button from "./ui/Button";
import Container from "./ui/Container";
import Input from "./ui/Input";

export default function NewsletterSubscribe() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setName("");
    setEmail("");
  };

  return (
    <section id="newsletter" className="w-full bg-teal-50 py-16">
      <Container>
        <h2 className="mb-8 text-center text-3xl font-bold capitalize text-navy">
          Get Subscribe To Our Latest News & Update
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            variant="underline"
            inputSize="lg"
            className="text-brand-navy placeholder:text-brand-navy/50 sm:flex-1"
          />

          <Input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            variant="underline"
            inputSize="lg"
            className="text-brand-navy placeholder:text-brand-navy/50 sm:flex-1"
          />

          <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
            Submit Now
          </Button>
        </form>

        <div className="mt-6 flex justify-center">
          <Link
            href="/newsletter"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:text-coral"
          >
            Browse all newsletters <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
