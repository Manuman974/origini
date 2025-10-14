import { useState } from "react";
import Reveal from "./Reveal";
import menuData from "../data/menu.json";

export default function MenuSection() {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen((prev) => (prev === i ? null : i));

  return (
    <div className="w-full">
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-display text-aubergine text-center mb-4">
          Notre menu
        </h2>
      </Reveal>

      <Reveal delay={120}>
        <p className="text-center text-gris text-lg leading-relaxed max-w-2xl mx-auto mb-12 font-sans">
          Une sélection d’antipasti, pasta fresca et dolci faits maison.  
        </p>
      </Reveal>

      <div className="max-w-5xl mx-auto divide-y divide-olive/10">
        {menuData.map((section, i) => {
          const isOpen = open === i;

          return (
            <Reveal key={section.category} delay={200 + i * 120}>
              <div>
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between py-4 text-left font-sans text-aubergine text-xl hover:opacity-90 transition-opacity"
                >
                  <span>{section.category}</span>
                  <span
                    className={`inline-block transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-[max-height,padding] duration-300 ease-out ${
                    isOpen ? "max-h-96 py-2" : "max-h-0 py-0"
                  }`}
                >
                  <ul className="pl-4 text-olive text-base list-disc">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="py-1">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
       {/* 🔽 Bouton Téléchargement */}
       <div className="mt-10 flex justify-center">
        <a
          href="/carte.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Télécharger la carte
        </a>
      </div>
    </div>
  );
}
