import Reveal from "./Reveal";

const items = [
  { id: "p1", title: "PRESTATION 1", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus." },
  { id: "p2", title: "PRESTATION 2", desc: "Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus." },
  { id: "p3", title: "PRESTATION 3", desc: "Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Mauris rhoncus orci in imperdiet placerat." },
];

export default function Prestations() {
  return (
    <>
      {/* Ligne 1 : visuel cercle (largeur fixe) + titre & texte (colonne fluide) */}
      <div
        className="
          grid gap-8 lg:gap-6 items-center
          grid-cols-1
          lg:[grid-template-columns:380px_1fr]
        "
      >
        {/* Visuel : cercle carré, taille stable */}
        <Reveal>
          <div className="flex justify-center items-center">
            <div className="size-72 lg:size-70 rounded-full overflow-hidden shadow-sm">
              <img
                src="public/images/prestations/photo-portrait.jpg"
                alt="Origini — cuisine italienne"
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    "data:image/svg+xml;charset=UTF-8," +
                    encodeURIComponent(
                      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'>
                        <rect width='100%' height='100%' fill='#E5E4D3'/>
                        <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
                          fill='#8E3948' font-family='Montserrat' font-size='24'>Image manquante</text>
                      </svg>`
                    );
                }}
              />
            </div>
          </div>
        </Reveal>

        {/* Titre + paragraphe */}
        <Reveal delay={100}>
          <div>
            <h2 className="font-display text-[#8E3948] text-3xl md:text-4xl lg:text-[2.2rem] leading-tight mb-4">
              Origini, traiteur italien
            </h2>
            <p className="font-sans text-[rgb(82,82,82)] leading-relaxed max-w-[62ch]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Ligne 2 : 3 prestations (stack mobile / 3 colonnes desktop) */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {items.map((it, i) => (
          <Reveal key={it.id} delay={200 + i * 120}>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#51816B] mb-5" />
              <h3 className="font-sans font-light tracking-wide uppercase text-[#8E3948] text-sm md:text-base mb-3">
                {it.title}
              </h3>
              <p className="font-sans text-[rgb(82,82,82)] text-sm leading-relaxed max-w-[36ch]">
                {it.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
