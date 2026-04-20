interface SectionTitleProps {
  title: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export default function SectionTitle({ title, className = "", as: Tag = "h2" }: SectionTitleProps) {
  return (
    <div className={["mb-6", className].filter(Boolean).join(" ")}>
      <Tag className="text-2xl font-bold text-navy">{title}</Tag>
      <div className="relative border-t border-b border-gray-200 h-1 mt-4">
        <div className="absolute left-0 -top-px w-10 h-1 bg-coral" />
      </div>
    </div>
  );
}
