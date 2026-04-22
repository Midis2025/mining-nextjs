import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  Zap,
  Globe,
  Users,
  TrendingUp,
  Layers,
  MousePointer2,
  Shield,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import PageHero from "@/components/ui/PageHero";
import ServicesFAQ from "./ServicesFAQ";

export const metadata: Metadata = {
  title: "Services | Mining Discovery",
  description: "Bespoke media and marketing solutions for the global mining industry.",
};

const services = [
  {
    id: "digital-branding",
    title: "Digital Branding",
    description:
      "Your brand's visibility is not enough; it should also be acknowledged. We create brand identities with layout, value, and recognition as their main characteristics, thus making the mining and industrial fields remember the company.",
    icon: <Globe size={24} />,
    color: "navy",
    fullDescription: "Digital branding goes beyond just a logo or website. We craft a comprehensive brand identity that resonates with your target audience in the mining and industrial sectors. Our approach includes market research, competitive analysis, brand positioning, and consistent messaging across all digital touchpoints.",
    benefits: [
      "Increased brand recognition and recall",
      "Enhanced market positioning",
      "Consistent messaging across platforms",
      "Improved customer trust and credibility",
      "Competitive differentiation"
    ]
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    description:
      "Create debates that are significant for both you and your customers. Our team takes care of your social media by inventing campaigns, applying strategies backed with data, and producing the kind of content that will resonate with your audience and strengthen your brand's voice.",
    icon: <Users size={24} />,
    color: "gold",
    fullDescription: "Social media is where your audience lives. We create engaging campaigns that spark meaningful conversations with your community. From content creation to community management and paid advertising, we handle every aspect of your social presence.",
    benefits: [
      "Increased brand awareness",
      "Higher engagement rates",
      "Community building and loyalty",
      "Real-time customer insights",
      "Cost-effective marketing reach"
    ]
  },
  {
    id: "google-ads",
    title: "Google Ads & Paid Campaigns",
    description:
      "Get to your customers where it is most effective. The Google Ads that we create and manage will lead to clicks, sales, and your company's growth that can be tracked and quantified.",
    icon: <TrendingUp size={24} />,
    color: "navy",
    fullDescription: "Drive qualified traffic and measurable results with expertly managed Google Ads campaigns. We optimize every dollar spent through continuous testing, refinement, and data-driven strategies.",
    benefits: [
      "Increased qualified leads",
      "Better ROI on advertising spend",
      "Targeted reach to your ideal customers",
      "Real-time performance tracking",
      "Continuous optimization and improvement"
    ]
  },
  {
    id: "linkedin-meta-ads",
    title: "LinkedIn & Meta Ads",
    description:
      "We create and maintain ad campaigns on LinkedIn and Meta for different purposes, from connecting with professionals to engaging with a large audience that will lead to brand visibility, leads, and awareness of the brand.",
    icon: <MousePointer2 size={24} />,
    color: "gold",
    fullDescription: "Leverage the power of professional and social networks to reach decision-makers and industry professionals. Our specialized campaigns are designed to generate B2B leads and build brand authority.",
    benefits: [
      "Access to C-suite decision makers",
      "Professional audience targeting",
      "Higher quality leads",
      "Brand authority building",
      "Multi-channel integration"
    ]
  },
  {
    id: "logo-design",
    title: "Logo & Visual Design",
    description:
      "The logo is the marketing element that brands use the most. Our team of designers will create visuals that define and portray your brand accurately and with much imagination and skill.",
    icon: <Layers size={24} />,
    color: "navy",
    fullDescription: "Your logo is the face of your brand. We create distinctive, memorable visual identities that capture the essence of your business and stand out in the competitive mining industry.",
    benefits: [
      "Memorable brand identity",
      "Professional appearance",
      "Market differentiation",
      "Versatile design for all platforms",
      "Long-lasting brand value"
    ]
  },
  {
    id: "public-relations",
    title: "Public Relations (PR)",
    description:
      "We make sure that your company is in the limelight not by spending money but by gaining it. Through media contacts, press releases, and thought leadership, we create credibility and influence the way your story is told.",
    icon: <Star size={24} />,
    color: "gold",
    fullDescription: "Build credibility and influence through strategic media relations and thought leadership. We connect you with journalists, industry publications, and key influencers to amplify your message.",
    benefits: [
      "Enhanced brand credibility",
      "Media coverage and publicity",
      "Industry recognition",
      "Thought leadership positioning",
      "Crisis management support"
    ]
  },
  {
    id: "webinars-events",
    title: "Webinars & Events",
    description:
      "Capture the attention of your audience through significant digital interactions. We organize and conduct proficient webinars and events that provide education, motivation, and development of your position in the industry.",
    icon: <Zap size={24} />,
    color: "navy",
    fullDescription: "Create memorable experiences that educate, engage, and inspire your audience. From webinar production to large-scale virtual events, we handle all technical and logistical aspects.",
    benefits: [
      "Direct audience engagement",
      "Lead generation opportunities",
      "Knowledge sharing platform",
      "Industry authority establishment",
      "Valuable audience insights"
    ]
  },
  {
    id: "website-development",
    title: "Website Development",
    description:
      "Your website is the cornerstone of your online presence. We create and produce quick, user-friendly, and good-looking websites that turn visitors into customers and business allies.",
    icon: <MousePointer2 size={24} />,
    color: "gold",
    fullDescription: "A high-performance website is essential in today's digital landscape. We build fast, responsive, and conversion-optimized websites that serve as powerful business tools.",
    benefits: [
      "Professional online presence",
      "Improved user experience",
      "Mobile optimization",
      "Better search engine rankings",
      "Increased conversions"
    ]
  },
  {
    id: "app-development",
    title: "App Development",
    description:
      "Be in the lead with intelligent, easy-to-use mobile and web applications. We design and launch apps that improve interaction, make operations easier, and bring actual value to the company from beginning to end.",
    icon: <Layers size={24} />,
    color: "navy",
    fullDescription: "Custom applications that solve real business problems. We develop intuitive, scalable solutions for web and mobile platforms that enhance user engagement and operational efficiency.",
    benefits: [
      "Competitive technological advantage",
      "Improved operational efficiency",
      "Enhanced customer experience",
      "Scalable and maintainable code",
      "Future-proof architecture"
    ]
  },
];

const faqs = [
  {
    question: "How do you ensure targeted investor reach?",
    answer:
      "We utilize our proprietary database of over 50,000 verified mining professionals and high-net-worth investors, combined with precision digital targeting on LinkedIn and industry-specific platforms.",
  },
  {
    question: "What is the typical lead time for a media campaign?",
    answer:
      "Standard editorial features can be live within 7-10 days, while comprehensive digital marketing ecosystems or large-scale web projects typically range from 4-8 weeks.",
  },
  {
    question: "Can we track the performance of our campaigns?",
    answer:
      "Absolutely. We provide real-time dashboards for all digital campaigns, including detailed metrics on reach, engagement, and investor click-through rates.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-background min-h-screen">
      {/* ── HERO ── */}
      <PageHero
        eyebrow="Mining Discovery"
        title="Our Services"
        description="Bespoke media and marketing solutions that bridge resource discovery and investor realization — through sophisticated editorial, digital, and PR strategies."
      />

      {/* ── CORE SOLUTIONS GRID ── */}
      <section id="solutions" className="py-12 bg-white">
        <Container>
          <SectionTitle title="Core Solutions" className="mb-12" />
          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <Link
                key={idx}
                href={`/services/${service.id}`}
              >
                <div
                  className={`group relative p-10 flex flex-col h-full transition-all duration-500 hover:-translate-y-2 rounded-sm border cursor-pointer ${service.color === 'gold'
                      ? 'bg-brand-gold border-brand-gold/20 shadow-[0_20px_50px_rgba(168,136,72,0.15)]'
                      : 'bg-navy border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.2)]'
                    }`}
                >
                  {/* Decorative Number */}
                  <div className={`absolute top-6 right-8 text-4xl font-black opacity-10 transition-opacity group-hover:opacity-20 ${service.color === 'gold' ? 'text-navy' : 'text-white'
                    }`}>
                    0{idx + 1}
                  </div>

                  {/* Icon Circle */}
                  <div className={`size-12 rounded-full flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 ${service.color === 'gold'
                      ? 'bg-navy text-brand-gold'
                      : 'bg-brand-gold text-navy'
                    }`}>
                    {service.icon}
                  </div>

                  <div className="flex items-start gap-4 mb-6">
                    {/* Vertical Accent Line (from original design) */}
                    <div className={`w-1 h-8 rounded-full mt-1 ${service.color === 'gold' ? 'bg-navy' : 'bg-brand-gold'
                      }`} />
                    <h3 className={`text-2xl font-black uppercase tracking-tighter leading-tight ${service.color === 'gold' ? 'text-navy' : 'text-white'
                      }`}>
                      {service.title}
                    </h3>
                  </div>

                  <p className={`text-sm leading-relaxed mb-10 flex-grow ${service.color === 'gold' ? 'text-navy/70' : 'text-gray-400'
                    }`}>
                    {service.description}
                  </p>

                  <div className="mt-auto pt-6 border-t border-current/10">
                    <div
                      className={`inline-flex items-center gap-3 font-black uppercase tracking-widest text-[11px] transition-all group-hover:gap-5 ${service.color === 'gold' ? 'text-navy' : 'text-brand-gold'
                        }`}
                    >
                      Learn More <ArrowRight size={16} />
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-sm blur-3xl -z-10 ${service.color === 'gold' ? 'bg-brand-gold/30' : 'bg-navy/30'
                    }`} />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── TRUST & DATA ── */}
      <section className="bg-navy relative overflow-hidden py-12">
        {/* Subtle Texture Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-24 lg:grid-cols-2">
            <div>
              <h2 className="mb-8 text-5xl leading-tight font-black tracking-tighter text-white uppercase">
                WE OPERATE AT THE <br />
                <span className="text-brand-gold">INTERSECTION</span> OF <br />
                MEDIA & CAPITAL.
              </h2>
              <p className="mb-12 max-w-lg text-lg text-gray-400">
                Our approach is data-driven and results-oriented. We provide the clarity required
                for complex mineral investment decisions.
              </p>
              <div className="grid grid-cols-2 gap-8">
                {[
                  { label: "Global Reach", val: "1.2M+", icon: <Globe size={24} /> },
                  { label: "Integrity", val: "100%", icon: <Shield size={24} /> },
                  { label: "Daily Actions", val: "500k+", icon: <MousePointer2 size={24} /> },
                  { label: "Industry Insights", val: "24/7", icon: <Star size={24} /> },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-3">
                    <div className="text-brand-gold">{item.icon}</div>
                    <div className="text-3xl font-black text-white">{item.val}</div>
                    <div className="text-micro font-black tracking-[0.3em] text-gray-500 uppercase">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-brand-gold/20 absolute -inset-10 rounded-full blur-[80px]" />
              <div className="relative aspect-square overflow-hidden rounded-sm border border-white/10 shadow-2xl">
                <Image
                  src="/services/digital-marketing.png"
                  alt="Analytics"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── FAQ SECTION ── */}
      <section className="py-12 bg-surface-muted">
        <Container size="narrow">
          <SectionTitle title="Partnership Questions" className="mb-12" />
          <ServicesFAQ items={faqs} />
        </Container>
      </section>

      {/* ── BOLD CTA ── */}
      <section className="py-12">
        <Container>
          <div className="bg-brand-gold text-navy group relative overflow-hidden rounded-sm p-16 shadow-2xl md:p-24 text-left">
            <div className="absolute inset-0 bg-white opacity-0 transition-opacity duration-700 group-hover:opacity-10" />
            <div className="relative z-10">
              <SectionTitle title="Ready to scale your story?" className="mb-10 [&_h2]:text-navy [&_span]:text-navy" />
              <p className="text-navy/70 mb-12 max-w-xl text-lg font-bold">
                Join the global mining firms who trust Mining Discovery for their strategic
                communication and investor relations needs.
              </p>
              <Link
                href="/contact"
                className="bg-navy inline-block rounded-sm px-12 py-6 text-sm font-black tracking-[0.2em] text-white uppercase shadow-2xl transition-all hover:scale-105"
              >
                Secure Your Presence
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
