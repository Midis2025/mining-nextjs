import Image from "next/image";
import { FileText, Calendar } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getReports } from "@/services/api/reports";

export default async function ReportsSection() {
  const reports = await getReports(6);
  if (reports.length === 0) return null;

  return (
    <section className="w-full py-14">
      <Container>
        <SectionTitle title="Reports" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => (
            <div
              key={report.documentId}
              className="flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="relative size-20 shrink-0 overflow-hidden rounded bg-gray-100">
                {report.image ? (
                  <Image
                    src={report.image}
                    alt={report.title}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <FileText className="size-8 text-gray-300" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Report
                </span>
                <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-navy">
                  {report.title}
                </h3>
                {report.description && (
                  <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                    {report.description}
                  </p>
                )}
                {report.date && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-gray-400">
                    <Calendar className="size-3.5" />
                    {report.date}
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
