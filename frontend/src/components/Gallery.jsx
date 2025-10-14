import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { instagramMock } from "../lib/instagramMock";
import Reveal from "./Reveal";

const USE_MOCK = true;

export default function Gallery() {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (USE_MOCK) {
        setPosts(instagramMock);
        return;
      }
      try {
        const res = await api.get("/instagram");
        if (!cancelled) setPosts(res.data?.data ?? []);
      } catch (e) {
        console.error(e);
        if (!cancelled) {
          setError("mock");
          setPosts(instagramMock);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!posts) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-square bg-olive/10 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <>
      {error === "mock" && (
        <p className="mb-4 text-sm text-olive/60">
          Mode aperçu activé (photos simulées).
        </p>
      )}

      {/* Grille plein écran sans espaces */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {posts.map((p, idx) => (
          <Reveal key={p.id ?? idx} delay={idx * 60}>
            <a
              href={p.permalink || "#"}
              target={p.permalink ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={p.caption || "Publication Instagram"}
              className="group relative block overflow-hidden"
            >
              {/* Image avec zoom au hover */}
              <img
                src={p.imageUrl}
                alt={p.caption || "Origini — publication"}
                loading="lazy"
                className="block w-full h-full object-cover aspect-square
                           transition-transform duration-700 ease-out
                           group-hover:scale-[1.3] will-change-transform"
              />

              {/* Voile noir uniquement sur desktop */}
              <span
                className="absolute inset-0 bg-transparent md:bg-black/40
                           transition-colors duration-700 ease-out
                           md:group-hover:bg-black/0"
              ></span>
            </a>
          </Reveal>
        ))}
      </div>
    </>
  );
}
