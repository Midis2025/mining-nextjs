import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "About Us | Mining Discovery",
  description:
    "Learn about Mining Discovery — the trusted global voice in mining, founded to bring clarity, depth, and transparency to the mining industry.",
};

const team = [
  {
    initials: "GS",
    name: "Gaurav Sharma",
    role: "Founder, Mining Discovery",
    bio: "Michael Clark, who established Mining Discovery, is at the forefront with an idea that the global mining industry should communicate via innovation. He concentrates on the U.S. and Canada practices and thus directs the content strategy, digital marketing, and outreach of the platform. Mining Discovery has matured into a vibrant media and marketing centre under his guidance, where mining firms, investors, and professionals exchange knowledge and grow their footprint. His speciality covers the areas of advertising, PR, eCommerce, and web development, which result in the creation of scalable solutions applicable to both the technology and the storytelling sides. His progressive approach is very much a part of Mining Discovery, which has already earned the reputation of a trustworthy partner in the industry's growth.",
    reverse: false,
  },
  {
    initials: "SB",
    name: "Sagar Bakshi",
    role: "Director & Co-Founder, Mining Discovery",
    bio: "The platform of Mining Discovery, masterminded by Sagar Bakshi, connects the global mining community and also empowers it. He is mainly focusing on U.S. and Canadian mining activities and is the one that helps the companies put out their messages regarding industry news, corporate updates, and event promotions. Mining Discovery, under his leadership, has grown into a total growth partner and is providing services like advertising, public relations, brand marketing, and web development. Apart from this, Sagar is also working with eCommerce startups on Shopify and Amazon by giving them dropshipping and digital marketing support. His strategic planning, coupled with his innovative methods, will continue to play a significant role in the measurable growth of the mining and digital marketing industries.",
    reverse: true,
  },
  {
    initials: "PV",
    name: "Purujit Vij",
    role: "Chief Technology Officer, Mining Discovery",
    bio: "Purujit Vij serves as the Chief Technology Officer at Mining Discovery, bringing a sharp technical acumen and an innovative mindset to everything he builds. A passionate technology enthusiast with an unwavering commitment to continuous learning, Purujit stays at the forefront of emerging technologies — ensuring the platform consistently delivers best-in-class performance, scalability, and user experience. His hands-on approach to implementing cutting-edge solutions has been instrumental in shaping Mining Discovery's robust digital infrastructure. Beyond the world of technology, Purujit is a creative individual with a deep passion for music as a DJ, a pursuit that reflects his unique ability to balance technical precision with creative intuition. His drive for excellence and forward-thinking perspective make him a key force behind Mining Discovery's ongoing digital evolution.",
    reverse: false,
  },
];

const advisors = [
  {
    initials: "LS",
    name: "Laura Stein",
    bio: "Mining Discovery Advisor, Laura Stein is one of the predecessors with 50-plus years of exceptional global mining industry experience. There exists a lighter shade in her operational experience and knowledge matrix across mineral and market boundaries in exploration, project development, and strategic advisory operations. Laura has been reputed for the singular ability to guide projects through discovery and development while staying true to her principles out of respect for the challenge put in front of her. Designing a full range of support and services, she enables Mining Discovery in the identification, evaluation, and advancement of promising mineral opportunities with confidence and transparency.",
  },
  {
    initials: "CP",
    name: "Chris Powell",
    bio: "A Mining Discovery Advisor, Chris Powell has decades of experience in journalism and in the precious metals markets. He is Connecticut-based and his background includes 56 years at the Journal Inquirer, 44 of them as managing editor, while still writing influential political columns. Chris is also a founding member of the Gold Anti-Trust Action Committee (GATA), and its secretary/treasurer, an organization formed for the purpose of exposing and combating gold market manipulations by the central banks. Through his writings for the GATA Dispatch as well as his international advocacy, Chris has been an active voice against uncertainty and for fair dealing in the gold and mineral markets.",
  },
];

export default function AboutUs() {
  return (
    <main className="bg-background min-h-screen">
      {/* ── HERO ── */}
      <PageHero
        eyebrow="Mining Discovery"
        title="About Us"
        description="Mining Discovery is the trusted global voice in mining — founded to bring clarity, depth, and transparency to the stories that matter."
      />

      {/* ── ORIGIN ── */}
      <section className="py-12">
        <Container>
          <div className=" max-w-4xl">
            <SectionTitle title="Origin of Mining Discovery" />
            <div className="mt-8 space-y-6 text-base leading-relaxed font-medium text-gray-600">
              <p>
                Mining Discovery began in 2022, founded by{" "}
                <strong className="text-navy">Michael Clark</strong> and{" "}
                <strong className="text-navy">Sagar Bakshi</strong> with a shared vision: to bring
                clarity and depth to a field often clouded by noise and half-truths. Both coming
                from different backgrounds — mining markets and strategic communication — they
                realised the mining sector lacked a strong, trustworthy voice dedicated to the
                stories that matter: corporate actions, sustainability, exploration, regulation,
                investor relations, and innovation.
              </p>
              <p>
                They believed that mining isn&apos;t just about rocks and machines; it&apos;s about
                people, communities, economies, and the future of our planet. And they set out to
                build a platform that honors all of that.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── MANAGEMENT TEAM ── */}
      <section className="py-12">
        <Container>
          <SectionTitle title="Management Team" />
          <div className="mt-8 flex flex-col gap-10">
            {team.map((person) => (
              <div
                key={person.name}
                className={`group hover:shadow-brand-gold/10 relative flex w-full flex-col items-center gap-8 overflow-hidden rounded-3xl border border-gray-100 bg-white p-10 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:flex-row ${person.reverse ? "sm:flex-row-reverse" : ""
                  }`}
              >
                <div className="bg-brand-gold/5 group-hover:bg-brand-gold/10 absolute top-0 right-0 -mt-16 -mr-16 h-32 w-32 rounded-bl-full transition-colors" />
                <div className="bg-navy flex size-32 shrink-0 items-center justify-center rounded-2xl text-4xl font-black text-white shadow-lg">
                  {person.initials}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-navy mb-2 text-3xl font-black tracking-tighter uppercase">
                    {person.name}
                  </h3>
                  <p className="text-brand-gold mb-6 text-[10px] font-black tracking-[0.4em] uppercase">
                    {person.role}
                  </p>
                  <p className="text-sm leading-relaxed font-medium text-gray-600">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── ADVISORS ── */}
      <section className="py-12">
        <Container>
          <SectionTitle title="Advisors" />
          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
            {advisors.map((advisor) => (
              <div
                key={advisor.name}
                className="group hover:shadow-brand-gold/10 relative flex w-full flex-col  gap-8 overflow-hidden rounded-3xl border border-gray-100 bg-white p-10 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="bg-brand-gold/5 group-hover:bg-brand-gold/10 absolute top-0 right-0 -mt-16 -mr-16 h-32 w-32 rounded-bl-full transition-colors" />
                <div className="bg-navy flex size-28 shrink-0 items-center justify-center rounded-2xl text-4xl font-black text-white shadow-lg">
                  {advisor.initials}
                </div>
                <div className="flex-1 ">
                  <h3 className="text-navy mb-2 text-3xl font-black tracking-tighter uppercase">
                    {advisor.name}
                  </h3>
                  <p className="text-brand-gold mb-6 text-[10px] font-black tracking-[0.4em] uppercase">
                    Advisor, Mining Discovery
                  </p>
                  <p className="text-sm leading-relaxed font-medium text-left text-gray-600">
                    {advisor.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── OUR PURPOSE ── */}
      <section className="bg-navy relative overflow-hidden py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_50%_50%,#a88848_0%,transparent_70%)]" />
        </div>
        <Container className="relative z-10">
          <div className="mb-20 text-center">
            <h2 className="text-5xl font-black tracking-tighter text-white uppercase">
              Our <span className="text-brand-gold">Purpose</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Illuminate the Industry",
                desc: "Report clearly on exploration, production, regulation, investment, and ESG.",
              },
              {
                title: "Insight into Action",
                desc: "Interpret the news so that leaders and investors can make informed decisions.",
              },
              {
                title: "Foster Transparency",
                desc: "Provide a clear view of company operations, risks, and community impact.",
              },
              {
                title: "Build Bridges",
                desc: "Connecting firms, investors, regulators, and communities through journalism and data.",
              },
            ].map((p, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:bg-white/10"
              >
                <div className="bg-brand-gold text-navy mb-6 flex size-10 items-center justify-center rounded-full font-black">
                  {i + 1}
                </div>
                <h4 className="mb-4 text-xl font-black tracking-tighter text-white uppercase">
                  {p.title}
                </h4>
                <p className="text-sm leading-relaxed font-medium text-gray-400">{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── OUR PRINCIPLES ── */}
      <section className="py-12">
        <Container>
          <SectionTitle title="Our Principles" />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
            {[
              { title: "Integrity", desc: "Truthful, verified reporting above all else." },
              { title: "Clarity", desc: "Explain complex issues in plain, impactful language." },
              {
                title: "Innovation",
                desc: "Adopting new tools and formats to keep coverage relevant.",
              },
              {
                title: "Respect",
                desc: "Consideration for communities, environment, investors, and workers.",
              },
              {
                title: "Partnership",
                desc: "Collaborating with companies, experts, and institutions as allies.",
              },
            ].map((p, i) => (
              <div
                key={i}
                className="hover:border-brand-gold rounded-2xl border border-gray-100 bg-gray-50/30 p-8 text-center transition-colors"
              >
                <h4 className="text-navy mb-3 text-lg font-black tracking-tighter uppercase">
                  {p.title}
                </h4>
                <p className="text-xs leading-relaxed font-bold text-gray-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── WHAT MAKES US UNIQUE ── */}
      <section className="py-12">
        <Container>
          <SectionTitle title="What Makes Us Unique" />
          <div className="mt-8 mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-2xl">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-8 text-sm font-black tracking-widest uppercase">Feature</th>
                  <th className="border-l border-white/10 p-8 text-sm font-black tracking-widest uppercase">
                    Why It Matters
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    f: "Industry-Focused Journalism",
                    m: "We specialize in mining for depth, context, and consistency.",
                  },
                  {
                    f: "Integrated Approach",
                    m: "We connect reporting, data, and branding — treating them as a single story.",
                  },
                  {
                    f: "Dual Perspective",
                    m: "We address both industry professionals and community stakeholders.",
                  },
                  {
                    f: "Media & Digital Strength",
                    m: "Editorial excellence meets SEO, visual storytelling, and syndication.",
                  },
                  {
                    f: "Founder-Driven Vision",
                    m: "Guided by the personal commitment of our founders for purpose-driven growth.",
                  },
                ].map((row, i) => (
                  <tr key={i} className="transition-colors hover:bg-gray-50">
                    <td className="text-navy border-r border-gray-100 p-8 font-black tracking-tighter uppercase">
                      {row.f}
                    </td>
                    <td className="p-8 font-medium text-gray-600">{row.m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ── LOOKING AHEAD ── */}
      <section className="py-12">
        <Container>
          <div className="bg-navy relative overflow-hidden rounded-3xl p-16 shadow-2xl lg:p-24 text-left">
            <SectionTitle title="Looking Ahead" className="[&_h2]:text-white [&_span]:text-white" />
            <div className="relative z-10 max-w-4xl">
              <p className="mb-12 text-base leading-relaxed font-medium text-gray-300">
                Mining Discovery aims to be the trusted global voice in mining — expanding coverage
                in Africa, Latin America, and Asia, developing advanced data tools, enriching video
                storytelling, and nurturing an engaged community that values truth over noise.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Button asChild className="bg-brand-gold shadow-brand-gold/20 px-12 py-8 text-sm font-black tracking-widest text-white uppercase shadow-xl transition-all hover:scale-105">
                  <Link href="/services">Explore Services</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/20 px-12 py-8 text-sm font-black tracking-widest text-white uppercase transition-all hover:bg-white/5"
                >
                  <Link href="/contact">Get in Touch</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
