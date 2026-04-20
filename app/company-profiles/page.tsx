import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Download } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getCompanyProfiles } from "@/services/api/company-profiles";
import type { CompanyProfile } from "@/services/api/company-profiles";

export const metadata: Metadata = {
  title: "Company Profiles",
  description:
    "Explore in-depth profiles of the world's leading mining companies — their projects, strategy, and vision for the future of the industry.",
};

export default async function CompanyProfilesPage() {
  const profiles = await getCompanyProfiles();

  return (
    <main className="bg-background">

      {/* ── Hero ── */}
      <section className="bg-navy py-16">
        <Container>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sand">
            Mining Companies
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl">
            Company Profiles
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
            Detailed profiles of leading mining and exploration companies — their flagship
            projects, growth strategy, and commitment to responsible resource development.
          </p>
        </Container>
      </section>

      {/* ── Grid ── */}
      <section className="py-14">
        <Container>
          <SectionTitle title="Featured Companies" />

          {profiles.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-24 text-center">
              <Building2 className="size-12 text-gray-300" />
              <p className="text-sm text-gray-400">No company profiles found.</p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {profiles.map((profile) => (
                <CompanyCard key={profile.id} profile={profile} />
              ))}
            </div>
          )}
        </Container>
      </section>

    </main>
  );
}

function CompanyCard({ profile }: { profile: CompanyProfile }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">

      {/* Portrait cover */}
      <div className="relative aspect-3/4 w-full overflow-hidden bg-gray-100">
        {profile.coverImage ? (
          <Image
            src={profile.coverImage}
            alt={profile.title}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Building2 className="size-16 text-gray-300" />
          </div>
        )}
      </div>

      {/* Name banner */}
      <div className="bg-navy px-4 py-3">
        <p className="text-sm font-extrabold text-white">{profile.title}</p>
      </div>

      {/* Bio + actions */}
      <div className="flex flex-1 flex-col p-4">
        {profile.bio && (
          <p className="line-clamp-4 text-xs leading-relaxed text-gray-500">
            {profile.bio}
          </p>
        )}

        {profile.pdfUrl && (
          <a
            href={profile.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg bg-coral px-4 py-2 text-xs font-bold text-white transition-opacity hover:opacity-80"
          >
            <Download className="size-3.5" />
            Download Profile
          </a>
        )}
      </div>

    </article>
  );
}
