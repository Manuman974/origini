// src/components/Reviews.jsx
import Reveal from "./Reveal";

const REVIEWS = [
  {
    id: 1,
    name: "Camille Dupont",
    rating: 5,
    text:
      "Cuisine authentique et généreuse, tout le monde s’est régalé ! Service impeccable, je recommande les yeux fermés."
  },
  {
    id: 2,
    name: "Julien Martin",
    rating: 5,
    text:
      "Des produits frais, des saveurs franches, et une équipe adorable. Mention spéciale pour les pasta fresca."
  },
  {
    id: 3,
    name: "Sarah Benali",
    rating: 4,
    text:
      "Très bonne expérience, tout était délicieux. Nous repasserons commande pour notre prochain événement."
  }
];

function Stars({ value = 5, size = 24 }) {
  return (
    <div className="flex justify-center gap-1" aria-label={`${value} étoiles`}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          className="shrink-0"
        >
          <path
            d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z"
            fill={i < value ? "#51816B" : "rgba(81,129,107,0.2)"}
          />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <>
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-display text-[#51816B] text-center mb-4">
          Témoignages
        </h2>
      </Reveal>

      <Reveal delay={120}>
        <p className="text-lg text-[rgb(82,82,82)] text-center leading-relaxed max-w-2xl mx-auto mb-12 font-sans">
          Ils nous ont fait confiance pour leurs événements — merci pour leurs mots.
        </p>
      </Reveal>

      {/* Mobile: 1 carte visible, swipe horizontal + snap */}
<div className="md:hidden -mx-4 px-4">
  <div
    className="flex gap-4 overflow-x-auto hide-scroll snap-x snap-mandatory scroll-pl-4 pb-2"
    style={{ WebkitOverflowScrolling: "touch" }}
    aria-label="Témoignages défilables horizontalement"
  >
    {REVIEWS.map((r) => (
      <article
        key={r.id}
        className="snap-center shrink-0 w-full bg-transparent p-4 text-center"
        style={{ scrollSnapStop: "always" }}
      >
              <h3 className="font-sans font-semibold italic text-[#51816B]">
                {r.name}
              </h3>
              <div className="mt-1">
                <Stars value={r.rating} />
              </div>
        <p className="mt-2 text-[rgb(82,82,82)] leading-relaxed font-sans">
          {r.text}
        </p>
      </article>
    ))}
  </div>
</div>

      {/* Desktop: grille 3 colonnes */}
      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {REVIEWS.map((r, i) => (
          <Reveal key={r.id} delay={200 + i * 120}>
            <article className="text-center p-6 bg-transparent">
            <h3 className="font-sans font-semibold italic text-[#51816B]">
                {r.name}
              </h3>
              <div className="mt-1">
                <Stars value={r.rating} />
              </div>
              <p className="mt-2 text-[rgb(82,82,82)] leading-relaxed font-sans">
                {r.text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a href="#contact" className="btn-tertiary">
          Donnez votre avis
        </a>
      </div>
    </>
  );
}
