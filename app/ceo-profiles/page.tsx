import type { Metadata } from "next";
import Image from "next/image";
import { Download, User } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getCeoProfiles } from "@/services/api/ceo-profiles";
import type { CeoProfile } from "@/services/api/ceo-profiles";

export const metadata: Metadata = {
  title: "CEO Profiles",
  description:
    "Meet the leaders driving the global mining industry — executive profiles of CEOs and directors across the world's foremost mining companies.",
};

export default async function CeoProfilesPage() {
  const profiles = await getCeoProfiles();

  return (
    <main className="bg-background">

      {/* ── Hero ── */}
      <section className="bg-navy py-16">
        <Container>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sand">
            Leadership
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl">
            CEO Profiles
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
            In-depth profiles of the executives and directors steering the world&apos;s
            leading mining companies — their vision, strategy, and impact on the global industry.
          </p>
        </Container>
      </section>

      {/* ── Grid ── */}
      <section className="py-14">
        <Container>
          <SectionTitle title="Executive Profiles" />

          {profiles.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-24 text-center">
              <User className="size-12 text-gray-300" />
              <p className="text-sm text-gray-400">No CEO profiles found.</p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {profiles.map((profile) => (
                <CeoCard key={profile.id} profile={profile} />
              ))}
            </div>
          )}
        </Container>
      </section>

    </main>
  );
}

function CeoCard({ profile }: { profile: CeoProfile }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">

      {/* Portrait cover image */}
      <div className="relative aspect-3/4 w-full overflow-hidden bg-gray-100">
        {profile.coverImage ? (
          <Image
            src={profile.coverImage}
            alt={profile.name}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : profile.headshot ? (
          <Image
            src={profile.headshot}
            alt={profile.name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <User className="size-16 text-gray-300" />
          </div>
        )}

        {/* Headshot bubble overlay */}
        {profile.headshot && profile.coverImage && (
          <div className="absolute bottom-3 right-3 size-14 overflow-hidden rounded-full border-2 border-white shadow-md">
            <Image
              src={profile.headshot}
              alt={`${profile.name} headshot`}
              fill
              className="object-cover"
              sizes="56px"
            />
          </div>
        )}
      </div>

      {/* Name banner */}
      <div className="bg-navy px-4 py-3">
        <p className="text-sm font-extrabold text-white">{profile.name}</p>
        <p className="mt-0.5 text-xs font-semibold leading-snug text-coral">
          {profile.designation}
        </p>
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
