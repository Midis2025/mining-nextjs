import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Globe, Users, TrendingUp, MousePointer2, Layers, Star, Zap, Shield } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";

// Define service type
interface Service {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  color: "navy" | "gold";
  fullDescription: string;
  benefits: string[];
}

// Import services data
const services: Service[] = [
  {
    id: "digital-branding",
    title: "Digital Branding",
    description: "Your brand's visibility is not enough; it should also be acknowledged. We create brand identities with layout, value, and recognition as their main characteristics, thus making the mining and industrial fields remember the company.",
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
    description: "Create debates that are significant for both you and your customers. Our team takes care of your social media by inventing campaigns, applying strategies backed with data, and producing the kind of content that will resonate with your audience and strengthen your brand's voice.",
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
    description: "Get to your customers where it is most effective. The Google Ads that we create and manage will lead to clicks, sales, and your company's growth that can be tracked and quantified.",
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
    description: "We create and maintain ad campaigns on LinkedIn and Meta for different purposes, from connecting with professionals to engaging with a large audience that will lead to brand visibility, leads, and awareness of the brand.",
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
    description: "The logo is the marketing element that brands use the most. Our team of designers will create visuals that define and portray your brand accurately and with much imagination and skill.",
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
    description: "We make sure that your company is in the limelight not by spending money but by gaining it. Through media contacts, press releases, and thought leadership, we create credibility and influence the way your story is told.",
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
    description: "Capture the attention of your audience through significant digital interactions. We organize and conduct proficient webinars and events that provide education, motivation, and development of your position in the industry.",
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
    description: "Your website is the cornerstone of your online presence. We create and produce quick, user-friendly, and good-looking websites that turn visitors into customers and business allies.",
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
    description: "Be in the lead with intelligent, easy-to-use mobile and web applications. We design and launch apps that improve interaction, make operations easier, and bring actual value to the company from beginning to end.",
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find(s => s.id === slug);
  
  if (!service) {
    return {
      title: "Service Not Found | Mining Discovery",
    };
  }

  return {
    title: `${service.title} | Mining Discovery Services`,
    description: service.description,
  };
}

export function generateStaticParams() {
  return services.map(service => ({
    slug: service.id,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find(s => s.id === slug);
  
  if (!service) {
    notFound();
  }

  // Get related services (excluding current one)
  const relatedServices = services
    .filter(s => s.id !== service.id)
    .slice(0, 3);

  const isGold = service.color === "gold";

  return (
    <main className="bg-[#fcfaf7] overflow-x-hidden">
      {/* ── BREADCRUMB ── */}
      <section className="bg-white border-b border-gray-200">
        <Container className="py-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-navy hover:text-brand-gold transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="text-sm font-bold uppercase tracking-wide">Back to Services</span>
          </Link>
        </Container>
      </section>

      {/* ── HERO SECTION ── */}
      <PageHero
        eyebrow="Our Services"
        title={service.title}
        description={service.description}
      />

      {/* ── FULL DESCRIPTION ── */}
      <section className="py-12 bg-white">
        <Container>
          <div className="max-w-4xl">
            <SectionTitle title="About This Service" />
            <div className="mt-8 space-y-6 text-base leading-relaxed font-medium text-gray-600">
              <p>{service.fullDescription}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── KEY BENEFITS ── */}
      <section className="py-12">
        <Container>
          <SectionTitle title="Key Benefits" />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="hover:border-brand-gold rounded-3xl border border-gray-100 bg-gray-50/30 p-8 transition-colors hover:shadow-xl"
              >
                <div className="bg-brand-gold text-navy mb-6 flex size-10 items-center justify-center rounded-full font-black">
                  <CheckCircle2 size={20} />
                </div>
                <p className="text-base leading-relaxed font-bold text-gray-600">{benefit}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── OUR PROCESS ── */}
      <section className="bg-navy relative overflow-hidden py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_50%_50%,#a88848_0%,transparent_70%)]" />
        </div>
        <Container className="relative z-10">
          <SectionTitle title="Our Process" className="[&_h2]:text-white [&_span]:text-white" />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Discovery", desc: "We understand your goals and challenges." },
              { step: "02", title: "Strategy", desc: "We develop a tailored approach for you." },
              { step: "03", title: "Execution", desc: "We implement with precision and care." },
              { step: "04", title: "Results", desc: "We deliver measurable, sustainable outcomes." },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:bg-white/10"
              >
                <div className="bg-brand-gold text-navy mb-6 flex size-10 items-center justify-center rounded-full font-black">
                  {idx + 1}
                </div>
                <h4 className="mb-4 text-xl font-black tracking-tighter text-white uppercase">
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed font-medium text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── RELATED SERVICES ── */}
      <section className="py-12">
        <Container>
          <SectionTitle title="Other Services" />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedServices.map((relatedService, idx) => (
              <Link key={idx} href={`/services/${relatedService.id}`}>
                <div className="group hover:shadow-brand-gold/10 relative flex w-full flex-col gap-6 overflow-hidden rounded-3xl border border-gray-100 bg-white p-10 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl h-full">
                  <div className="bg-brand-gold/5 group-hover:bg-brand-gold/10 absolute top-0 right-0 -mt-12 -mr-12 h-24 w-24 rounded-bl-full transition-colors" />
                  <div className={`size-14 rounded-2xl flex items-center justify-center shadow-lg ${
                    relatedService.color === 'gold' ? 'bg-brand-gold text-navy' : 'bg-navy text-white'
                  }`}>
                    {relatedService.icon}
                  </div>
                  <div>
                    <h3 className="text-navy mb-3 text-2xl font-black tracking-tighter uppercase">
                      {relatedService.title}
                    </h3>
                    <p className="text-sm leading-relaxed font-medium text-gray-600 line-clamp-3">
                      {relatedService.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="py-12">
        <Container>
          <div className="bg-brand-gold relative overflow-hidden rounded-3xl p-16 shadow-2xl lg:p-24 text-left">
            <SectionTitle title="Ready to Get Started?" className="[&_h2]:text-navy [&_span]:text-navy" />
            <div className="relative z-10 max-w-4xl">
              <p className="mb-12 text-base leading-relaxed font-medium text-navy/80">
                Let us help you implement this service and transform your business with Mining Discovery.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Button asChild className="bg-navy shadow-navy/20 px-12 py-8 text-sm font-black tracking-widest text-white uppercase shadow-xl transition-all hover:scale-105">
                  <Link href="/contact">Schedule a Consultation</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
