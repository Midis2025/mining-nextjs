import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Mining Discovery — the trusted global voice in mining, founded to bring clarity, depth, and transparency to the mining industry.",
};

const team = [
  {
    name: "Gaurav Sharma",
    role: "Founder, Mining Discovery",
    bio: "Michael Clark, who established Mining Discovery, is at the forefront with an idea that the global mining industry should communicate via innovation. He concentrates on the U.S. and Canada practices and thus directs the content strategy, digital marketing, and outreach of the platform. Mining Discovery has matured into a vibrant media and marketing centre under his guidance, where mining firms, investors, and professionals exchange knowledge and grow their footprint. His speciality covers the areas of advertising, PR, eCommerce, and web development, which result in the creation of scalable solutions applicable to both the technology and the storytelling sides. His progressive approach is very much a part of Mining Discovery, which has already earned the reputation of a trustworthy partner in the industry's growth.",
    image: "/about/gaurav-sharma.jpg",
    reverse: false,
  },
  {
    name: "Sagar Bakshi",
    role: "Director & Co-Founder, Mining Discovery",
    bio: "The platform of Mining Discovery, masterminded by Sagar Bakshi, connects the global mining community and also empowers it. He is mainly focusing on U.S. and Canadian mining activities and is the one that helps the companies put out their messages regarding industry news, corporate updates, and event promotions. Mining Discovery, under his leadership, has grown into a total growth partner and is providing services like advertising, public relations, brand marketing, and web development. Apart from this, Sagar is also working with eCommerce startups on Shopify and Amazon by giving them dropshipping and digital marketing support. His strategic planning, coupled with his innovative methods, will continue to play a significant role in the measurable growth of the mining and digital marketing industries.",
    image: "/about/sagar-bakshi.jpg",
    reverse: true,
  },
];

const advisors = [
  {
    name: "Laura Stein",
    bio: "Mining Discovery Advisor, Laura Stein is one of the predecessors with 50-plus years of exceptional global mining industry experience. There exists a lighter shade in her operational experience and knowledge matrix across mineral and market boundaries in exploration, project development, and strategic advisory operations. Laura has been reputed for the singular ability to guide projects through discovery and development while staying true to her principles. Designing a full range of support and services, she enables Mining Discovery in the identification, evaluation, and advancement of promising mineral opportunities with confidence and transparency.",
    image: "/about/laura-stein.jpg",
  },
  {
    name: "Chris Powell",
    bio: "A Mining Discovery Advisor, Chris Powell has decades of experience in journalism and in the precious metals markets. He is Connecticut-based and his background includes 56 years at the Journal Inquirer, 44 of them as managing editor, while still writing influential political columns. Chris is also a founding member of the Gold Anti-Trust Action Committee (GATA), and its secretary/treasurer, an organization formed for the purpose of exposing and combating gold market manipulations by the central banks. Through his writings for the GATA Dispatch as well as his international advocacy, Chris has been an active voice for fair dealing in the gold and mineral markets.",
    image: "/about/chris-powell.jpg",
  },
];

const purposes = [
  { title: "Illuminate the Industry", desc: "Report clearly on exploration, production, regulation, investment, and ESG." },
  { title: "Insight into Action", desc: "Interpret the news so that leaders and investors can make informed decisions." },
  { title: "Foster Transparency", desc: "Provide a clear view of company operations, risks, and community impact." },
  { title: "Build Bridges", desc: "Connecting firms, investors, regulators, and communities through journalism and data." },
];

const principles = [
  { title: "Integrity", desc: "Truthful, verified reporting above all else." },
  { title: "Clarity", desc: "Explain complex issues in plain, impactful language." },
  { title: "Innovation", desc: "Adopting new tools and formats to keep coverage relevant." },
  { title: "Respect", desc: "Consideration for communities, environment, investors, and workers." },
  { title: "Partnership", desc: "Collaborating with companies, experts, and institutions as allies." },
];

const uniqueFeatures = [
  { feature: "Industry-Focused Journalism", why: "We specialize in mining for depth, context, and consistency." },
  { feature: "Integrated Approach", why: "We connect reporting, data, and branding — treating them as a single story." },
  { feature: "Dual Perspective", why: "We address both industry professionals and community stakeholders." },
  { feature: "Media & Digital Strength", why: "Editorial excellence meets SEO, visual storytelling, and syndication." },
  { feature: "Founder-Driven Vision", why: "Guided by the personal commitment of our founders for purpose-driven growth." },
];

export default function AboutUs() {
  return (
    <main className="bg-background">

      {/* ── Origin Section ── */}
      <section className="bg-navy py-16">
        <Container>
          <div className="max-w-3xl text-left">
            <h1 className="text-2xl font-bold uppercase tracking-wide text-brand-sand">
              ORIGIN OF MINING DISCOVERY
            </h1>
            <div className="mt-2 mb-6 h-0.5 w-28 bg-brand-gold" />
            <p className="mb-5 text-base leading-relaxed text-white/80">
              Mining Discovery began in 2022, founded by <strong className="text-white">Michael Clark</strong> and{" "}
              <strong className="text-white">Sagar Bakshi</strong> with a shared vision: to bring clarity and depth to a
              field often clouded by noise and half-truths. Both coming from different backgrounds,
              mining markets, and strategic communication, they realised the mining sector lacked a
              strong, trustworthy voice dedicated to the stories that matter:{" "}
              <span className="font-semibold text-brand-sand">
                corporate actions, sustainability, exploration, regulation, investor relations, and
                innovation.
              </span>
            </p>
            <p className="text-base leading-relaxed text-white/80">
              They believed that mining isn&apos;t just about rocks and machines; it&apos;s about
              people, communities, economies, and the future of our planet. And they set out to
              build a platform that honors all of that.
            </p>
          </div>
        </Container>
      </section>

      {/* ── Management Team ── */}
      <section className="py-10">
        <Container>
          <h2 className="text-center text-2xl font-bold text-navy">Management Team</h2>
          <div className="mx-auto mt-2 mb-10 h-0.5 w-28 bg-brand-gold" />

          <div className="flex flex-col items-center gap-14">
            {team.map((person) => (
              <div
                key={person.name}
                className={`group relative flex w-full max-w-[950px] flex-col items-center gap-6 overflow-hidden rounded-2xl bg-white p-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl hover:shadow-brand-gold/20 sm:flex-row ${
                  person.reverse ? "sm:flex-row-reverse" : ""
                }`}
              >
                {/* Gold border reveal on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-brand-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Placeholder image */}
                <div className="relative h-52 w-40 shrink-0 overflow-hidden rounded-xl shadow-md">
                  <div className="flex h-full w-full items-center justify-center bg-gray-200 text-4xl font-extrabold text-gray-400">
                    {person.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="absolute inset-0 bg-linear-to-t from-black/25 to-transparent" />
                </div>

                {/* Content */}
                <div className="flex-1 text-left">
                  <h3 className="mb-1 text-xl font-bold text-navy">{person.name}</h3>
                  <p className="mb-3 text-sm font-bold text-brand-gold">{person.role}</p>
                  <p className="text-sm leading-7 text-gray-600">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Our Advisors ── */}
      <section className="py-16">
        <Container>
          <h2 className="text-center text-2xl font-bold text-navy">Our Advisors</h2>
          <div className="mx-auto mt-2 mb-10 h-0.5 w-28 bg-brand-gold" />

          <div className="flex flex-wrap justify-center gap-7">
            {advisors.map((advisor) => (
              <div
                key={advisor.name}
                className="group relative w-full max-w-[500px] overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-brand-gold hover:shadow-xl"
              >
                {/* Gold top accent */}
                <div className="absolute inset-x-0 top-0 h-[5px] bg-linear-to-r from-brand-gold via-brand-sand to-brand-gold" />

                {/* Placeholder image — top right */}
                <div className="absolute right-6 top-6 h-36 w-28 overflow-hidden rounded-xl border-2 border-brand-gold shadow-md transition-transform duration-300 group-hover:scale-[1.04]">
                  <div className="flex h-full w-full items-center justify-center bg-gray-200 text-2xl font-extrabold text-gray-400">
                    {advisor.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                </div>

                {/* Content pushed below image height */}
                <div className="mt-28">
                  <h3 className="mb-2 border-l-4 border-brand-gold pl-3 text-xl font-bold text-brand-gold tracking-wide">
                    {advisor.name}
                  </h3>
                  <p className="text-sm leading-7 text-gray-600">{advisor.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Our Purpose ── */}
      <section className="py-14">
        <Container>
          <h2 className="text-center text-2xl font-bold text-navy">Our Purpose</h2>
          <div className="mx-auto mt-2 mb-10 h-0.5 w-28 bg-brand-gold" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {purposes.map(({ title, desc }) => (
              <div
                key={title}
                className="rounded-xl bg-white p-6 text-center shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="mb-2 text-base font-semibold text-navy">{title}</h3>
                <p className="text-sm leading-relaxed text-brand-gold">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Our Principles ── */}
      <section className="py-14">
        <Container>
          <h2 className="text-center text-2xl font-bold text-navy">Our Principles</h2>
          <div className="mx-auto mt-2 mb-10 h-0.5 w-28 bg-brand-gold" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {principles.map(({ title, desc }) => (
              <div
                key={title}
                className="rounded-xl bg-white p-6 text-center shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="mb-2 text-base font-semibold text-navy">{title}</h3>
                <p className="text-sm leading-relaxed text-brand-gold">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── What Makes Us Unique ── */}
      <section className="py-14">
        <Container>
          <h2 className="text-center text-2xl font-bold text-navy">What Makes Us Unique</h2>
          <div className="mx-auto mt-2 mb-10 h-0.5 w-28 bg-brand-gold" />

          <div className="overflow-hidden rounded-xl bg-white shadow-md">
            <table className="w-full border-collapse text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left font-bold text-gray-700">Feature</th>
                  <th className="px-6 py-4 text-left font-bold text-gray-700">Why It Matters</th>
                </tr>
              </thead>
              <tbody>
                {uniqueFeatures.map(({ feature, why }, idx) => (
                  <tr key={feature} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-6 py-4 font-medium text-gray-800">{feature}</td>
                    <td className="px-6 py-4 text-gray-600">{why}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={2} className="h-[3px] bg-brand-gold p-0" />
                </tr>
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ── Looking Ahead ── */}
      <section className="py-14">
        <Container>
          <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 text-center shadow-md">
            <h3 className="mb-4 text-xl font-bold text-navy">Looking Ahead</h3>
            <p className="text-sm leading-7 text-gray-600">
              Mining Discovery aims to be the trusted global voice in mining — expanding coverage in
              Africa, Latin America, and Asia, developing advanced data tools, enriching video
              storytelling, and nurturing an engaged community that values truth over noise.
            </p>
          </div>
        </Container>
      </section>

    </main>
  );
}