import { useEffect, useRef, useState } from "react";

export default function Reveal({
  children,
  className = "",
  delay = 0, // délai en ms (stagger)
  once = true, // true = joue une fois
  y = 16, // décalage vertical (px)
}) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          if (once) io.disconnect();
        } else if (!once) {
          setShow(false);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      style={{
        transition: "transform 600ms ease, opacity 600ms ease",
        transitionDelay: `${delay}ms`,
        transform: show ? "translateY(0)" : `translateY(${y}px)`,
        opacity: show ? 1 : 0,
        willChange: "transform, opacity",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
