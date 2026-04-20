import Image from "next/image";
import { Layers, Calendar } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getProjects } from "@/services/api/projects";

export default async function ProjectsSection() {
  const projects = await getProjects(6);
  if (projects.length === 0) return null;

  return (
    <section className="w-full bg-gray-50 py-14">
      <Container>
        <SectionTitle title="Projects" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.documentId}
              className="flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="relative size-20 shrink-0 overflow-hidden rounded bg-gray-100">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Layers className="size-8 text-gray-300" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Project
                </span>
                <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-navy">
                  {project.title}
                </h3>
                {project.description && (
                  <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                    {project.description}
                  </p>
                )}
                {project.author && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-gray-400">
                    <Calendar className="size-3.5" />
                    {project.author}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
