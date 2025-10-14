// src/components/Hero.jsx
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <div
      className="relative w-full h-[90vh] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/public/images/hero/visuel-hero.jpg')" }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "#274035", opacity: 0.85 }}
      />

      {/* Contenu centré */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center px-4 max-w-2xl text-[#F6EFD7] font-sans">
          <Reveal delay={0}>
            <h1 className="text-4xl md:text-6xl font-display">
              Origini, traiteur italien
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-4 text-lg md:text-xl opacity-90">
              Une cuisine sincère et généreuse, née de l’amour des bons produits.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/carte.pdf" className="btn-primary">Voir la carte</a>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
