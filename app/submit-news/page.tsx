"use client";

import { useState } from "react";
import { Check, ArrowRight, ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import TrustedBrands from "@/components/features/TrustedBrands";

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
    answer: "Your news is distributed to a global network of over 1,200 media outlets, including Google News, Bing News, AP, and industry-specific portals relevant to your sector.",
  },
  {
    question: "What is the typical turnaround time?",
    answer: "Standard turnaround is 48 hours. Our National and Premium plans offer accelerated distribution within 24 hours.",
  },
  {
    question: "Can I track the performance of my release?",
    answer: "Yes, all plans include an analytics report. Higher-tier plans provide more granular data including regional reach and engagement metrics.",
  },
  {
    question: "Do you offer editorial support?",
    answer: "Our National and International plans include editorial review to ensure your press release meets professional standards.",
  },
];

type BillingCycle = "monthly" | "quarterly" | "yearly";

export default function SubmitNewsPage() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  return (
    <main className="bg-white overflow-x-hidden">
      {/* ── BOLD HERO SECTION ── */}
      <section className="relative min-h-[90vh] overflow-hidden bg-navy flex items-center">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_20%_30%,#a88848_0%,transparent_50%)]" />
          <div className="absolute bottom-0 right-0 h-full w-full bg-[radial-gradient(circle_at_80%_70%,#a88848_0%,transparent_50%)]" />
        </div>

        <div className="absolute right-[-10%] top-[10%] size-[600px] rounded-full border border-brand-gold/10 animate-spin-slow pointer-events-none" />
        <div className="absolute left-[-5%] bottom-[-10%] size-[400px] rounded-full border border-brand-gold/10 animate-spin-slow-reverse pointer-events-none" />

        <Container className="relative z-10 py-20 text-center">
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/5 border border-white/10 px-6 py-2.5 backdrop-blur-md mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Manrope • The Gold Standard in Media</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 uppercase">
              SUBMIT YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-sand to-brand-gold animate-gradient-x">NEWS RELEASE</span>
            </h1>

            <p className="text-xl text-gray-400 max-w-3xl leading-relaxed mb-12 mx-auto font-medium">
              Distribute your news to the world's most trusted media outlets and reach <br className="hidden md:block" />
              millions of readers globally with our powerful distribution network.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-40 grayscale brightness-200 hover:grayscale-0 transition-all duration-700">
              <div className="text-lg font-black tracking-widest text-white uppercase">Bing</div>
              <div className="text-lg font-black tracking-widest text-white uppercase">Google News</div>
              <div className="text-lg font-black tracking-widest text-white uppercase">AP</div>
              <div className="text-lg font-black tracking-widest text-white uppercase">Reuters</div>
              <div className="text-lg font-black tracking-widest text-white uppercase">Financial Times</div>
              <div className="text-lg font-black tracking-widest text-white uppercase">FN</div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── PRICING SECTION ── */}
      <section className="py-24 bg-white border-t border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-gold/5 rounded-full blur-[120px] -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-navy/5 rounded-full blur-[120px] -ml-20 -mb-20" />
        
        <Container className="relative z-10">
          <div className="flex justify-center mb-20">
            <div className="inline-flex bg-gray-100 p-1.5 rounded-xl border border-gray-200/50 shadow-inner">
              {(["monthly", "quarterly", "yearly"] as BillingCycle[]).map((cycle) => (
                <button
                  key={cycle}
                  onClick={() => setBillingCycle(cycle)}
                  className={`px-8 py-3 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                    billingCycle === cycle
                      ? "bg-brand-gold text-white shadow-lg shadow-brand-gold/20 scale-105"
                      : "text-gray-400 hover:text-navy"
                  }`}
                >
                  {cycle}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {pricingPlans.slice(0, 3).map((plan, idx) => (
              <div 
                key={idx} 
                className={`relative p-10 rounded-2xl border flex flex-col transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${
                  plan.highlight || billingCycle !== "monthly"
                  ? 'border-brand-gold bg-white ring-1 ring-brand-gold shadow-xl shadow-brand-gold/5' 
                  : 'border-gray-100 bg-white shadow-lg'
                }`}
              >
                <div className="mb-10 text-center">
                  <h3 className="text-xl font-black text-navy uppercase tracking-tighter mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-black text-navy tracking-tighter transition-all duration-500">
                      ${plan.price[billingCycle]}
                    </span>
                  </div>
                  <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mt-3">per distribution cycle</p>
                </div>

                <div className="space-y-4 mb-12 flex-grow">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 group/item">
                      <div className="size-5 rounded-full flex items-center justify-center shrink-0 border border-brand-gold/20 text-brand-gold mt-0.5 transition-colors group-hover/item:bg-brand-gold group-hover/item:text-white">
                        <Check size={10} strokeWidth={4} />
                      </div>
                      <span className="text-sm text-gray-600 font-bold leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button className={`w-full py-6 rounded-xl uppercase tracking-widest font-black text-[10px] shadow-lg transition-transform active:scale-95 ${
                  plan.highlight || billingCycle !== "monthly" ? 'bg-brand-gold text-white' : 'bg-navy text-white'
                }`}>
                  Select Package
                </Button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricingPlans.slice(3, 6).map((plan, idx) => (
              <div 
                key={idx} 
                className="relative p-10 rounded-2xl border border-gray-100 bg-white flex flex-col transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 shadow-lg"
              >
                <div className="mb-10 text-center">
                  <h3 className="text-xl font-black text-navy uppercase tracking-tighter mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-black text-navy tracking-tighter">
                      ${plan.price[billingCycle]}
                    </span>
                  </div>
                  <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mt-3">per distribution cycle</p>
                </div>

                <div className="space-y-4 mb-12 flex-grow">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 group/item">
                      <div className="size-5 rounded-full flex items-center justify-center shrink-0 border border-gray-100 text-brand-gold mt-0.5 group-hover/item:border-brand-gold/50">
                        <Check size={10} strokeWidth={4} />
                      </div>
                      <span className="text-sm text-gray-600 font-bold leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button className="w-full py-6 rounded-xl uppercase tracking-widest font-black text-[10px] bg-navy text-white shadow-lg active:scale-95">
                  Select Package
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-32 bg-gray-50/50 relative overflow-hidden">
        <Container>
          <div className="text-center mb-24">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy/5 border border-navy/10 mb-6">
              <div className="size-1.5 rounded-full bg-brand-gold animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/60">Execution Workflow</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-navy uppercase tracking-tighter mb-6">
              How It <span className="text-brand-gold">Works</span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute top-10 left-1/2 w-[70%] h-px bg-brand-gold/30 -translate-x-1/2 hidden lg:block" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 relative z-10">
              {[
                { step: "01", title: "Prepare your story", desc: "Craft your message with precision using our tools or AI assistant." },
                { step: "02", title: "Select distribution", desc: "Choose the package that aligns with your regional or global goals." },
                { step: "03", title: "Get published", desc: "Watch your story reach major news networks and millions of readers." },
              ].map((item, i) => (
                <div key={i} className="text-center group">
                  <div className="size-20 rounded-full bg-navy text-white flex items-center justify-center text-2xl font-black mb-8 mx-auto shadow-2xl transition-transform group-hover:scale-110 border-4 border-white ring-4 ring-brand-gold/10">
                    {item.step}
                  </div>
                  <h4 className="text-xl font-black text-navy uppercase tracking-tighter mb-4 group-hover:text-brand-gold transition-colors">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-[250px] mx-auto font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── FAQ SECTION ── */}
      <section className="py-32 bg-white border-t border-gray-100">
        <Container size="narrow">
          <div className="text-center mb-24">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy/5 border border-navy/10 mb-6">
              <div className="size-1.5 rounded-full bg-brand-gold animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/60">Support Center</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-navy uppercase tracking-tighter mb-6">
              Common <span className="text-brand-gold">Questions</span>
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-100 last:border-0">
                <button className="w-full py-8 flex items-center justify-between text-left group">
                  <span className="text-lg font-black text-navy uppercase tracking-tighter group-hover:text-brand-gold transition-colors">{faq.question}</span>
                  <div className="size-8 rounded-full bg-gray-50 flex items-center justify-center text-brand-gold transition-all group-hover:bg-brand-gold group-hover:text-white">
                    <ChevronDown size={18} className="transition-transform group-hover:rotate-180" />
                  </div>
                </button>
                <div className="pb-8 text-gray-500 text-base leading-relaxed font-medium">{faq.answer}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── READY TO MAKE HEADLINES ── */}
      <section className="py-32">
        <Container>
          <div className="relative rounded-3xl overflow-hidden bg-navy p-16 lg:p-24 text-center shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-brand-gold opacity-40 animate-pulse" />
            <div className="relative z-10">
              <h2 className="text-5xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-12 leading-[0.9]">
                Ready to make <br /> <span className="text-brand-gold">headlines?</span>
              </h2>
              <div className="flex flex-wrap gap-6 justify-center">
                <Button className="px-12 py-8 text-sm font-black uppercase tracking-widest bg-brand-gold text-white hover:scale-105 transition-all shadow-xl shadow-brand-gold/20">Submit News Now</Button>
                <Button variant="outline" className="px-12 py-8 text-sm font-black uppercase tracking-widest border-white/20 text-white hover:bg-white/5 transition-all">Talk to an Expert</Button>
              </div>
              <div className="mt-8 text-white/40 text-[10px] font-black uppercase tracking-widest">No credit card required for consultation</div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── INTERESTED IN OUR SERVICES ── */}
      <section className="pb-32">
        <Container>
          <div className="flex flex-col lg:flex-row items-center justify-between p-12 lg:p-16 bg-navy border-l-8 border-brand-gold rounded-r-3xl shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="max-w-2xl mb-8 lg:mb-0 relative z-10">
              <h3 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tighter mb-4">
                Interested <span className="text-brand-gold">in our services?</span> <br />
                We're here to help!
              </h3>
              <p className="text-gray-400 text-sm font-bold">Our expert team is standing by to help you craft the perfect distribution strategy.</p>
            </div>
            <Button className="px-12 py-6 bg-white text-navy hover:bg-gray-100 font-black uppercase tracking-widest text-[10px] rounded-xl transition-all shadow-xl active:scale-95 relative z-10">
              Book A Media Audit
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
