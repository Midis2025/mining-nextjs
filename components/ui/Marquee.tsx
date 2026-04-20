import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  gap?: string;
}

export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = false,
  gap = "1rem",
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden",
        pauseOnHover && "pause-on-hover",
        className
      )}
      style={{ "--gap": gap } as React.CSSProperties}
    >
      {/* Duplicate twice so the loop is seamless */}
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn(
            "flex shrink-0 items-center",
            reverse ? "animate-marquee-reverse" : "animate-marquee"
          )}
          style={{ gap }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
