interface SectionTitleProps {
  title: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

function GoldenTitle({ text }: { text: string }) {
  if (text.length < 2) return <>{text}</>;
  return (
    <>
      {text[0]}
      <span className="text-brand-gold">{text[1]}</span>
      {text.slice(2)}
    </>
  );
}

export default function SectionTitle({ title, className = "", as: Tag = "h2" }: SectionTitleProps) {
  return (
    <div className={["mb-6", className].filter(Boolean).join(" ")}>
      <Tag className="text-navy text-2xl font-bold">
        <GoldenTitle text={title} />
      </Tag>
      <div className="relative mt-4 h-1 border-t border-b border-gray-200">
        <div className="bg-coral absolute -top-px left-0 h-1 w-10" />
      </div>
    </div>
  );
}
