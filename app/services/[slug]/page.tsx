import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Globe, Users, TrendingUp, MousePointer2, Layers, Star, Zap, Shield } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

// Define service type
interface Service {
  id: string;
  title: string;
  description: string;
  icon: JSX.Element;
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
      <section className={`relative min-h-[70vh] overflow-hidden flex items-center ${isGold ? 'bg-brand-gold' : 'bg-navy'}`}>
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
          <div className="absolute bottom-0 right-0 h-full w-full bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
        </div>

        {/* Floating Geometric Shapes */}
        <div className="absolute right-[-10%] top-[10%] size-[500px] rounded-full border border-white/10 animate-spin-slow pointer-events-none" />
        <div className="absolute left-[-5%] bottom-[-10%] size-[300px] rounded-full border border-white/10 animate-spin-slow-reverse pointer-events-none" />

        <Container className="relative z-10 py-20">
          <div className="max-w-4xl">
            {/* Icon */}
            <div className={`size-16 rounded-full flex items-center justify-center mb-8 ${isGold
              ? 'bg-navy text-brand-gold'
              : 'bg-brand-gold text-navy'
              }`}>
              {service.icon}
            </div>

            {/* Title */}
            <h1 className={`text-6xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter mb-8 uppercase`}>
              {service.title}
            </h1>

            {/* Description */}
            <p className={`text-xl leading-relaxed max-w-2xl ${isGold ? 'text-navy/70' : 'text-gray-300'}`}>
              {service.description}
            </p>
          </div>
        </Container>
      </section>

      {/* ── FULL DESCRIPTION ── */}
      <section className="py-24 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-black text-navy uppercase tracking-tighter mb-8">
              About This <span className="text-brand-gold">Service</span>
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-12">
              {service.fullDescription}
            </p>

            {/* Key Benefits */}
            <div className="mt-16">
              <h3 className="text-2xl font-black text-navy uppercase tracking-tighter mb-10">
                Key <span className="text-brand-gold">Benefits</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-brand-gold/10 border border-brand-gold/20">
                        <CheckCircle2 size={18} className="text-brand-gold" />
                      </div>
                    </div>
                    <div>
                      <p className="text-navy font-bold text-lg">{benefit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Process Section */}
            <div className="mt-20 pt-20 border-t border-gray-200">
              <h3 className="text-2xl font-black text-navy uppercase tracking-tighter mb-10">
                Our <span className="text-brand-gold">Process</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { step: "01", title: "Discovery", desc: "We understand your goals and challenges" },
                  { step: "02", title: "Strategy", desc: "We develop a tailored approach for you" },
                  { step: "03", title: "Execution", desc: "We implement with precision and care" },
                  { step: "04", title: "Results", desc: "We deliver measurable outcomes" },
                ].map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="text-5xl font-black text-brand-gold/10 mb-4">{item.step}</div>
                    <h4 className="text-lg font-black text-navy mb-2 uppercase">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                    {idx < 3 && (
                      <div className="hidden md:block absolute top-8 -right-3 w-6 h-0.5 bg-brand-gold/20" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── RELATED SERVICES ── */}
      <section className="py-24 bg-navy">
        <Container>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-16">
            Other <span className="text-brand-gold">Services</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedServices.map((relatedService, idx) => (
              <Link key={idx} href={`/services/${relatedService.id}`}>
                <div className={`group relative p-8 rounded-sm transition-all duration-300 h-full hover:-translate-y-2 cursor-pointer ${relatedService.color === 'gold'
                    ? 'bg-brand-gold border border-brand-gold/20'
                    : 'bg-white/5 border border-white/10 hover:border-brand-gold/50'
                  }`}>
                  <div className={`size-10 rounded-full flex items-center justify-center mb-6 ${relatedService.color === 'gold'
                      ? 'bg-navy text-brand-gold'
                      : 'bg-brand-gold text-navy'
                    }`}>
                    {relatedService.icon}
                  </div>
                  <h3 className={`text-xl font-black uppercase tracking-tighter mb-3 ${relatedService.color === 'gold' ? 'text-navy' : 'text-white'
                    }`}>
                    {relatedService.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${relatedService.color === 'gold' ? 'text-navy/60' : 'text-gray-400'
                    }`}>
                    {relatedService.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="py-24">
        <Container>
          <div className="bg-brand-gold p-16 md:p-24 rounded-sm text-navy text-center relative overflow-hidden group shadow-2xl">
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
            <div className="relative z-10">
              <h2 className="text-5xl md:text-6xl font-black leading-[0.9] tracking-tighter uppercase mb-8">
                Ready to Get <br /> Started?
              </h2>
              <p className="text-navy/70 text-lg font-bold max-w-xl mx-auto mb-12">
                Let us help you implement this service and transform your business with Mining Discovery.
              </p>
              <Link href="/contact" className="inline-block px-12 py-6 bg-navy text-white font-black uppercase tracking-[0.2em] text-sm rounded-sm hover:scale-105 transition-all shadow-2xl">
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
