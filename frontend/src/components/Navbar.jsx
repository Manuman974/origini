import { useEffect, useState } from "react";

const LINKS = [
  { href: "#about",   label: "À propos" },
  { href: "#menu",    label: "Menu" },
  { href: "#gallery", label: "Galerie" },
  { href: "#reviews", label: "Avis" },
  { href: "#contact", label: "Contact" },
];

function BurgerX({ open }) {
  const base =
    "absolute left-1/2 top-1/2 w-6 h-[2px] bg-current rounded " +
    "transition-transform duration-300 ease-in-out " +
    "-translate-x-1/2 -translate-y-1/2 origin-center will-change-transform";

  return (
    <span className="relative block w-10 h-10">
      {/* Barre du haut */}
      <span
        className={
          base +
          " " +
          (open ? "rotate-45 translate-y-0" : "-translate-y-[6px] rotate-0")
        }
      />
      {/* Barre du milieu */}
      <span
        className={
          base +
          " " +
          (open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100")
        }
      />
      {/* Barre du bas */}
      <span
        className={
          base +
          " " +
          (open ? "-rotate-45 translate-y-0" : "translate-y-[6px] rotate-0")
        }
      />
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Ferme le menu si on repasse en desktop
  useEffect(() => {
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Bloque le scroll du body quand le menu est ouvert
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#8E3948] text-[#F6EFD7]">
      <nav className="md:container px-4 md:px-6 flex h-24 items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2">
          <img src="public/images/logo/logo-origini-creme.svg" alt="Origini" className="h-12 w-auto" />
        </a>

        {/* Menu desktop */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium uppercase font-sans">
  {LINKS.map((l) => (
    <li key={l.href} className="relative group">
      <a
        href={l.href}
        className="block px-2 py-2 text-[#F6EFD7] transition-colors duration-300 hover:text-[#F6EFD7]"
      >
        {l.label}
        {/* Trait fin animé (stretch + retract) */}
        <span
          className="absolute left-1/2 -bottom-0.5 h-[1px] w-full bg-[#F6EFD7]
                     origin-center scale-x-0 transition-transform duration-500 ease-out
                     group-hover:scale-x-100 group-hover:origin-center
                     -translate-x-1/2"
        ></span>
      </a>
    </li>
  ))}
</ul>

        {/* Burger mobile */}
        <button
  onClick={() => setOpen(!open)}
  aria-expanded={open}
  aria-controls="mobile-menu"
  aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
  className="md:hidden icon-btn text-[#F6EFD7]"
>
  <BurgerX open={open} />
</button>

      </nav>

      {/* Panneau mobile plein écran avec fondu */}
      <div
  id="mobile-menu"
  aria-hidden={!open}
  className={`md:hidden fixed inset-0 z-40 transition-all duration-300 ease-out ${
    open
      ? "opacity-100 translate-y-0 pointer-events-auto"
      : "opacity-0 -translate-y-4 pointer-events-none"
  }`}
>

        {/* Backdrop (clique pour fermer) */}
        <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />

        {/* Panneau */}
        <div className="absolute inset-0 bg-[#51816B] text-[#F6EFD7] flex flex-col">
          {/* Barre haut (logo + close) */}
          <div className="flex items-center bg-[#8E3948] justify-between h-24 px-4 border-b border-white/10">
            <a href="#hero" onClick={() => setOpen(false)} className="flex items-center gap-2">
              <img src="/logo-origini-creme.svg" alt="Origini" className="h-12 w-auto" />
            </a>
            <button
  type="button"
  aria-label="Fermer le menu"
  onClick={() => setOpen(false)}
  className="icon-btn text-[#F6EFD7]"
>
  <BurgerX open={true} />
</button>

          </div>

{/* Liens centrés avec fade + slide + stagger + séparateurs */}
<div className="flex-1 flex items-center justify-center w-full">
  <ul className="w-full max-w-sm text-center uppercase font-sans text-xl divide-y divide-[#F6EFD7]/30">
    {LINKS.map((l, i) => (
      <li key={l.href}>
        <a
          href={l.href}
          onClick={() => setOpen(false)}
          className={`block w-full px-6 py-6 text-[#F6EFD7]
                      transition-all duration-1000 ease-[cubic-bezier(.22,1,.36,1)]
                      hover:opacity-80 active:opacity-60
                      ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-24"}
                      motion-reduce:transition-none motion-reduce:transform-none`}
          style={{
            transitionDelay: open ? `${i * 100}ms` : "0ms",
            willChange: "opacity, transform",
          }}
        >
          {l.label}
        </a>
      </li>
    ))}
  </ul>
</div>

        </div>
      </div>
    </header>
  );
}
