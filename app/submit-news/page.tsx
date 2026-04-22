"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";

const pricingPlans = [
  {
    name: "Budget",
    price: { monthly: "457", quarterly: "1,235", yearly: "4,385" },
    description: "Ideal for local reach and startups.",
    features: [
      "Google News & Bing News",
      "250+ Media Outlets",
      "Social Media Sharing",
      "Basic Analytics Report",
      "48-Hour Turnaround",
      "Standard Support",
    ],
    highlight: false,
  },
  {
    name: "National",
    price: { monthly: "853", quarterly: "2,300", yearly: "8,190" },
    description: "Our most popular package for growing firms.",
    features: [
      "Everything in Budget",
      "500+ Media Outlets",
      "Major News Networks",
      "Industry Specific Portals",
      "Editorial Review",
      "24-Hour Turnaround",
    ],
    highlight: true,
  },
  {
    name: "AI Premium",
    price: { monthly: "1,295", quarterly: "3,500", yearly: "12,430" },
    description: "AI-powered reach for maximum impact.",
    features: [
      "Everything in National",
      "750+ Media Outlets",
      "AI Writing Assistant",
      "Global Press Reach",
      "Video Embedding",
      "VIP Support",
    ],
    highlight: false,
  },
  {
    name: "Multi State",
    price: { monthly: "599", quarterly: "1,620", yearly: "5,750" },
    description: "Targeted reach across multiple regions.",
    features: [
      "Regional News Focus",
      "350+ Media Outlets",
      "State-Level Targeting",
      "Local Industry Reach",
      "Detailed Regional Data",
      "Standard Support",
    ],
    highlight: false,
  },
  {
    name: "International",
    price: { monthly: "2,495", quarterly: "6,740", yearly: "23,950" },
    description: "Global distribution for major players.",
    features: [
      "Global News Syndication",
      "1200+ Media Outlets",
      "Multi-Language Support",
      "International Press Release",
      "Global PR Strategy",
      "24/7 Priority Support",
    ],
    highlight: false,
  },
  {
    name: "Custom",
    price: { monthly: "12,495", quarterly: "33,730", yearly: "119,950" },
    description: "Bespoke solutions for enterprise needs.",
    features: [
      "Tailored Distribution",
      "Full PR Management",
      "Dedicated Account Manager",
      "Custom Reporting",
      "Exclusive Media Access",
      "Priority Placement",
    ],
    highlight: false,
  },
];

const faqs = [
  {
    question: "Where does my news go?",
    answer:
      "Your news is distributed to a global network of over 1,200 media outlets, including Google News, Bing News, AP, and industry-specific portals relevant to your sector.",
  },
  {
    question: "What is the typical turnaround time?",
    answer:
      "Standard turnaround is 48 hours. Our National and Premium plans offer accelerated distribution within 24 hours.",
  },
  {
    question: "Can I track the performance of my release?",
    answer:
      "Yes, all plans include an analytics report. Higher-tier plans provide more granular data including regional reach and engagement metrics.",
  },
  {
    question: "Do you offer editorial support?",
    answer:
      "Our National and International plans include editorial review to ensure your press release meets professional standards.",
  },
];

type BillingCycle = "monthly" | "quarterly" | "yearly";

export default function SubmitNewsPage() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  return (
    <main className="overflow-x-hidden bg-white">
      {/* ── Hero ── */}
      <PageHero
        eyebrow="Mining Discovery"
        title="Submit Your News"
        description="Distribute your press release to 1,200+ global media outlets — including Google News, Bing, AP, and Reuters — and reach millions of industry readers worldwide."
      />

      {/* ── PRICING SECTION ── */}
      <section className="py-12 bg-white">
        <Container>
          <SectionTitle title="Distribution Packages" className="mb-12" />
          <div className="mb-12 flex justify-center">
            <div className="inline-flex rounded-xl border border-gray-200/50 bg-gray-100 p-1.5 shadow-inner">
              {(["monthly", "quarterly", "yearly"] as BillingCycle[]).map((cycle) => (
                <button
                  key={cycle}
                  onClick={() => setBillingCycle(cycle)}
                  className={`rounded-lg px-8 py-3 text-[10px] font-black tracking-[0.2em] uppercase transition-all duration-300 ${
                    billingCycle === cycle
                      ? "bg-brand-gold shadow-brand-gold/20 scale-105 text-white shadow-lg"
                      : "hover:text-navy text-gray-400"
                  }`}
                >
                  {cycle}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {pricingPlans.slice(0, 3).map((plan, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col rounded-2xl border p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                  plan.highlight || billingCycle !== "monthly"
                    ? "border-brand-gold ring-brand-gold shadow-brand-gold/5 bg-white shadow-xl ring-1"
                    : "border-gray-100 bg-white shadow-lg"
                }`}
              >
                <div className="mb-10 text-center">
                  <h3 className="text-navy mb-4 text-xl font-black tracking-tighter uppercase">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-navy text-5xl font-black tracking-tighter transition-all duration-500">
                      ${plan.price[billingCycle]}
                    </span>
                  </div>
                  <p className="mt-3 text-[9px] font-black tracking-widest text-gray-400 uppercase">
                    per distribution cycle
                  </p>
                </div>

                <div className="mb-12 flex-grow space-y-4">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="group/item flex items-start gap-3">
                      <div className="border-brand-gold/20 text-brand-gold group-hover/item:bg-brand-gold mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors group-hover/item:text-white">
                        <Check size={10} strokeWidth={4} />
                      </div>
                      <span className="text-sm leading-tight font-bold text-gray-600">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Button
                  asChild
                  className={`w-full rounded-xl py-6 text-[10px] font-black tracking-widest uppercase shadow-lg transition-transform active:scale-95 ${
                    plan.highlight || billingCycle !== "monthly"
                      ? "bg-brand-gold text-white"
                      : "bg-navy text-white"
                  }`}
                >
                  <Link href="/contact">Select Package</Link>
                </Button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {pricingPlans.slice(3, 6).map((plan, idx) => (
              <div
                key={idx}
                className="relative flex flex-col rounded-2xl border border-gray-100 bg-white p-10 shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="mb-10 text-center">
                  <h3 className="text-navy mb-4 text-xl font-black tracking-tighter uppercase">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-navy text-5xl font-black tracking-tighter">
                      ${plan.price[billingCycle]}
                    </span>
                  </div>
                  <p className="mt-3 text-[9px] font-black tracking-widest text-gray-400 uppercase">
                    per distribution cycle
                  </p>
                </div>

                <div className="mb-12 flex-grow space-y-4">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="group/item flex items-start gap-3">
                      <div className="text-brand-gold group-hover/item:border-brand-gold/50 mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-gray-100">
                        <Check size={10} strokeWidth={4} />
                      </div>
                      <span className="text-sm leading-tight font-bold text-gray-600">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Button asChild className="bg-navy w-full rounded-xl py-6 text-[10px] font-black tracking-widest text-white uppercase shadow-lg active:scale-95">
                  <Link href="/contact">Select Package</Link>
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-12 bg-gray-50/50">
        <Container>
          <SectionTitle title="How It Works" className="mb-12" />

          <div className="relative">
            <div className="bg-brand-gold/30 absolute top-10 left-1/2 hidden h-px w-[70%] -translate-x-1/2 lg:block" />
            <div className="relative z-10 grid grid-cols-1 gap-16 lg:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Prepare your story",
                  desc: "Craft your message with precision using our tools or AI assistant.",
                },
                {
                  step: "02",
                  title: "Select distribution",
                  desc: "Choose the package that aligns with your regional or global goals.",
                },
                {
                  step: "03",
                  title: "Get published",
                  desc: "Watch your story reach major news networks and millions of readers.",
                },
              ].map((item, i) => (
                <div key={i} className="group text-center">
                  <div className="bg-navy ring-brand-gold/10 mx-auto mb-8 flex size-20 items-center justify-center rounded-full border-4 border-white text-2xl font-black text-white shadow-2xl ring-4 transition-transform group-hover:scale-110">
                    {item.step}
                  </div>
                  <h4 className="text-navy group-hover:text-brand-gold mb-4 text-xl font-black tracking-tighter uppercase transition-colors">
                    {item.title}
                  </h4>
                  <p className="mx-auto max-w-[250px] text-sm leading-relaxed font-medium text-gray-500">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── FAQ SECTION ── */}
      <section className="py-12 bg-white border-t border-gray-100">
        <Container size="narrow">
          <SectionTitle title="Common Questions" className="mb-12" />
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-100 last:border-0">
                <button className="group flex w-full items-center justify-between py-8 text-left">
                  <span className="text-navy group-hover:text-brand-gold text-lg font-black tracking-tighter uppercase transition-colors">
                    {faq.question}
                  </span>
                  <div className="text-brand-gold group-hover:bg-brand-gold flex size-8 items-center justify-center rounded-full bg-gray-50 transition-all group-hover:text-white">
                    <ChevronDown
                      size={18}
                      className="transition-transform group-hover:rotate-180"
                    />
                  </div>
                </button>
                <div className="pb-8 text-base leading-relaxed font-medium text-gray-500">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── READY TO MAKE HEADLINES ── */}
      <section className="py-12">
        <Container>
          <div className="bg-navy relative overflow-hidden rounded-3xl p-16 shadow-2xl lg:p-24 text-left">
            <SectionTitle title="Ready to make headlines?" className="mb-8 [&_h2]:text-white [&_span]:text-white" />
            <div className="relative z-10 max-w-4xl">
              <div className="flex flex-wrap items-center gap-6">
                <Button asChild className="bg-brand-gold shadow-brand-gold/20 px-12 py-8 text-sm font-black tracking-widest text-white uppercase shadow-xl transition-all hover:scale-105">
                  <Link href="/contact">Submit News Now</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/20 px-12 py-8 text-sm font-black tracking-widest text-white uppercase transition-all hover:bg-white/5"
                >
                  <Link href="/contact">Talk to an Expert</Link>
                </Button>
              </div>
              <div className="mt-8 text-[10px] font-black tracking-widest text-white/40 uppercase">
                No credit card required for consultation
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── INTERESTED IN OUR SERVICES ── */}
      <section className="py-12">
        <Container>
          <div className="bg-navy border-brand-gold relative flex flex-col items-center justify-between overflow-hidden rounded-r-3xl border-l-8 p-12 shadow-2xl lg:flex-row lg:p-16">
            <div className="relative z-10 mb-8 max-w-2xl lg:mb-0">
              <h3 className="mb-4 text-3xl font-black tracking-tighter text-white uppercase lg:text-4xl">
                Looking for marketing services?
              </h3>
              <p className="text-sm font-bold text-gray-400">
                Our expert team is standing by to help you craft the perfect distribution strategy.
              </p>
            </div>
            <Button asChild className="text-navy relative z-10 rounded-xl bg-white px-12 py-6 text-[10px] font-black tracking-widest uppercase shadow-xl transition-all hover:bg-gray-100 active:scale-95">
              <Link href="/contact">Proceed with Custom Plan</Link>
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
