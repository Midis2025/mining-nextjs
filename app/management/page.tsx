import React from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Management & Vision | Mining Discovery",
  description: "Learn about the origin, leadership, and mission of Mining Discovery.",
};

export default function ManagementPage() {
  return (
    <main className="bg-white overflow-x-hidden">
      {/* ── BOLD HERO SECTION ── */}
      <section className="relative min-h-[60vh] overflow-hidden bg-navy flex items-center">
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
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Integrity • Clarity • Innovation</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 uppercase">
              MANAGEMENT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-sand to-brand-gold animate-gradient-x">& VISION</span>
            </h1>
          </div>
        </Container>
      </section>

      {/* ── ORIGIN SECTION ── */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-gold/5 rounded-full blur-[120px] -mr-20 -mt-20" />
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy/5 border border-navy/10 mb-6">
              <div className="size-1.5 rounded-full bg-brand-gold animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/60">Our Story</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-navy uppercase tracking-tighter mb-10">
              Origin of <span className="text-brand-gold">Mining Discovery</span>
            </h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-medium">
              <p>
                Mining Discovery began in 2022, founded by Michael Clark and Sagar Bakshi with a shared vision: to bring clarity and depth to a field often clouded by noise and half-truths. Both coming from different backgrounds, mining markets, and strategic communication, they realised the mining sector lacked a strong, trustworthy voice dedicated to the stories that matter: corporate actions, sustainability, exploration, regulation, investor relations, and innovation.
              </p>
              <p>
                They believed that mining isn’t just about rocks and machines; it’s about people, communities, economies, and the future of our planet. And they set out to build a platform that honors all of that.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── MANAGEMENT TEAM ── */}
      <section className="py-24 bg-gray-50/50">
        <Container>
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-navy uppercase tracking-tighter">
              Management <span className="text-brand-gold">Team</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Gaurav Sharma */}
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-bl-full -mr-16 -mt-16 group-hover:bg-brand-gold/10 transition-colors" />
              <h3 className="text-3xl font-black text-navy uppercase tracking-tighter mb-2">Gaurav Sharma</h3>
              <p className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em] mb-8">Founder, Mining Discovery</p>
              <p className="text-gray-600 leading-relaxed font-medium">
                Michael Clark, who established Mining Discovery, is at the forefront with an idea that the global mining industry should communicate via innovation. He concentrates on the U.S. and Canada practices and thus directs the content strategy, digital marketing, and outreach of the platform. Mining Discovery has matured into a vibrant media and marketing centre under his guidance, where mining firms, investors, and professionals exchange knowledge and grow their footprint. His speciality covers the areas of advertising, PR, eCommerce, and web development, which result in the creation of scalable solutions applicable to both the technology and the storytelling sides. His progressive approach is very much a part of Mining Discovery, which has already earned the reputation of a trustworthy partner in the industry’s growth.
              </p>
            </div>

            {/* Sagar Bakshi */}
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-bl-full -mr-16 -mt-16 group-hover:bg-brand-gold/10 transition-colors" />
              <h3 className="text-3xl font-black text-navy uppercase tracking-tighter mb-2">Sagar Bakshi</h3>
              <p className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em] mb-8">Director & Co-Founder, Mining Discovery</p>
              <p className="text-gray-600 leading-relaxed font-medium">
                The platform of Mining Discovery, masterminded by Sagar Bakshi, connects the global mining community and also empowers it. He is mainly focusing on U.S. and Canadian mining activities and is the one that helps the companies put out their messages regarding industry news, corporate updates, and event promotions. Mining Discovery, under his leadership, has grown into a total growth partner and is providing services like advertising, public relations, brand marketing, and web development. Apart from this, Sagar is also working with eCommerce startups on Shopify and Amazon by giving them dropshipping and digital marketing support. His strategic planning, coupled with his innovative methods, will continue to play a significant role in the measurable growth of the mining and digital marketing industries.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── OUR ADVISORS ── */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-navy uppercase tracking-tighter">
              Our <span className="text-brand-gold">Advisors</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="size-20 bg-navy text-white flex items-center justify-center rounded-2xl font-black text-3xl shrink-0">LS</div>
              <div>
                <h3 className="text-2xl font-black text-navy uppercase tracking-tighter mb-1">Laura Stein</h3>
                <p className="text-gray-600 leading-relaxed font-medium text-sm">
                  Mining Discovery Advisor, Laura Stein is one of the predecessors with 50-plus years of exceptional global mining industry experience. There exists a lighter shade in her operational experience and knowledge matrix across mineral and market boundaries in exploration, project development, and strategic advisory operations. Laura has been reputed for the singular ability to guide projects through discovery and development while staying true to her principles out of respect for the challenge put in front of her. Designing a full range of support and services, she enables Mining Discovery in the identification, evaluation, and advancement of promising mineral opportunities with confidence and transparency.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="size-20 bg-navy text-white flex items-center justify-center rounded-2xl font-black text-3xl shrink-0">CP</div>
              <div>
                <h3 className="text-2xl font-black text-navy uppercase tracking-tighter mb-1">Chris Powell</h3>
                <p className="text-gray-600 leading-relaxed font-medium text-sm">
                  A Mining Discovery Advisor, Chris Powell has decades of experience in journalism and in the precious metals markets. He is Connecticut-based and his background includes 56 years at the Journal Inquirer, 44 of them as managing editor, while still writing influential political columns. Chris is also a founding member of the Gold Anti-Trust Action Committee (GATA), and its secretary/treasurer, an organization formed for the purpose of exposing and combating gold market manipulations by the central banks. Through his writings for the GATA Dispatch as well as his international advocacy, Chris has been an active voice against uncertainty and for fair dealing in the gold and mineral markets. With his profound expertise and commitment, he takes a great interest in Mining Discovery’s mandate in the early-stage mineral exploration and discovery.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── OUR PURPOSE ── */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#a88848_0%,transparent_70%)]" />
        </div>
        <Container className="relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-white uppercase tracking-tighter">
              Our <span className="text-brand-gold">Purpose</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Illuminate the Industry", desc: "Report clearly on exploration, production, regulation, investment, and ESG." },
              { title: "Insight into Action", desc: "Interpret the news so that leaders and investors can make informed decisions." },
              { title: "Foster Transparency", desc: "Provide a clear view of company operations, risks, and community impact." },
              { title: "Build Bridges", desc: "Connecting firms, investors, regulators, and communities through journalism and data." },
            ].map((p, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all">
                <div className="size-10 bg-brand-gold rounded-full mb-6 flex items-center justify-center font-black text-navy">{i + 1}</div>
                <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-4">{p.title}</h4>
                <p className="text-gray-400 text-sm font-medium leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── OUR PRINCIPLES ── */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-navy uppercase tracking-tighter">
              Our <span className="text-brand-gold">Principles</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { title: "Integrity", desc: "Truthful, verified reporting above all else." },
              { title: "Clarity", desc: "Explain complex issues in plain, impactful language." },
              { title: "Innovation", desc: "Adopting new tools and formats to keep coverage relevant." },
              { title: "Respect", desc: "Consideration for communities, environment, investors, and workers." },
              { title: "Partnership", desc: "Collaborating with companies, experts, and institutions as allies." },
            ].map((p, i) => (
              <div key={i} className="p-8 rounded-2xl border border-gray-100 bg-gray-50/30 text-center hover:border-brand-gold transition-colors">
                <h4 className="text-lg font-black text-navy uppercase tracking-tighter mb-3">{p.title}</h4>
                <p className="text-gray-500 text-xs font-bold leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── WHAT MAKES US UNIQUE ── */}
      <section className="py-24 bg-gray-50/50">
        <Container>
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-navy uppercase tracking-tighter">
              What Makes Us <span className="text-brand-gold">Unique</span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto overflow-hidden rounded-3xl border border-gray-100 shadow-2xl bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-8 text-sm font-black uppercase tracking-widest">Feature</th>
                  <th className="p-8 text-sm font-black uppercase tracking-widest border-l border-white/10">Why It Matters</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { f: "Industry-Focused Journalism", m: "We specialize in mining for depth, context, and consistency." },
                  { f: "Integrated Approach", m: "We connect reporting, data, and branding — treating them as a single story." },
                  { f: "Dual Perspective", m: "We address both industry professionals and community stakeholders." },
                  { f: "Media & Digital Strength", m: "Editorial excellence meets SEO, visual storytelling, and syndication." },
                  { f: "Founder-Driven Vision", m: "Guided by the personal commitment of our founders for purpose-driven growth." },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="p-8 text-navy font-black uppercase tracking-tighter border-r border-gray-100">{row.f}</td>
                    <td className="p-8 text-gray-600 font-medium">{row.m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ── LOOKING AHEAD ── */}
      <section className="py-24 bg-white">
        <Container>
          <div className="relative rounded-3xl overflow-hidden bg-navy p-16 lg:p-24 text-center shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-brand-gold opacity-40" />
            <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-5xl lg:text-7xl font-black text-white uppercase tracking-tighter mb-10 leading-[0.9]">
                Looking <span className="text-brand-gold">Ahead</span>
              </h2>
              <p className="text-xl text-gray-300 font-medium leading-relaxed mb-12">
                Mining Discovery aims to be the trusted global voice in mining — expanding coverage in Africa, Latin America, and Asia, developing advanced data tools, enriching video storytelling, and nurturing an engaged community that values truth over noise.
              </p>
              <div className="flex flex-wrap gap-6 justify-center">
                <Button className="px-12 py-8 text-sm font-black uppercase tracking-widest bg-brand-gold text-white hover:scale-105 transition-all shadow-xl shadow-brand-gold/20">Explore Services</Button>
                <Button variant="outline" className="px-12 py-8 text-sm font-black uppercase tracking-widest border-white/20 text-white hover:bg-white/5 transition-all">Get in Touch</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
