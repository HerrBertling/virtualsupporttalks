import { useIntersectionObserver } from "usehooks-ts";

export default function FadeIn({ children }: { children: React.ReactNode }) {
  const { ref, isIntersecting } = useIntersectionObserver({});

  return (
    <div
      ref={ref}
      className={`transition-all duration-300 ${
        isIntersecting ? "opacity-100" : "translate-y-10 scale-95 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}
