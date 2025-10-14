// src/components/Footer.jsx
import { FaInstagram, FaFacebookF } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full">
      {/* ===== VERSION MOBILE ===== */}
<div className="bg-[#51816B] text-[#F6EFD7] pt-36 pb-48 flex flex-col items-center gap-10 md:hidden">
  {/* Logo */}
  <a href="#hero" aria-label="Accueil Origini">
    <img
      src="public/images/logo/logo-origini-creme.svg"
      alt="Origini"
      className="h-12 w-auto"
    />
  </a>

  {/* Contact */}
  <div className="flex flex-col items-center gap-2 text-md tracking-wide">
    <a
      href="tel:+33618127212"
      className="hover:opacity-50 active:opacity-15 transition"
    >
      +33 6 18 12 72 12
    </a>
    <a
      href="mailto:contact@origini.fr"
      className="hover:opacity-50 active:opacity-15 transition"
    >
      contact@origini.fr
    </a>
  </div>

  {/* Réseaux sociaux */}
  <div className="flex justify-center gap-6 text-3xl">
    <a
      href="https://instagram.com"
      target="_blank"
      rel="noreferrer"
      aria-label="Instagram"
      className="hover:opacity-50 active:opacity-15 transition"
    >
      <FaInstagram size={38} />
    </a>
    <a
      href="https://facebook.com"
      target="_blank"
      rel="noreferrer"
      aria-label="Facebook"
      className="hover:opacity-50 active:opacity-15 transition"
    >
      <FaFacebookF size={34} />
    </a>
  </div>

  {/* Bas de page */}
  <div className="mt-6 text-xs flex flex-col items-center gap-2">
    <span className="opacity-80">© 2025 Origini</span>
    <div className="flex gap-4">
      <a href="/cgv" className="hover:opacity-50 active:opacity-15 transition">
        CGV
      </a>
      <a href="/mentions-legales" className="hover:opacity-50 active:opacity-15 transition">
        Mentions légales
      </a>
    </div>
  </div>
</div>

      {/* ===== VERSION DESKTOP ===== */}
      <div className="hidden md:block bg-[#F6EFD7] text-[#8E3948] pt-24 pb-24">
        <div className="section-inner">
          {/* Ligne 1 */}
          <div className="grid grid-cols-3 items-center mb-8">
            {/* Logo */}
            <div className="flex justify-start">
              <a href="#hero" aria-label="Accueil Origini">
                <img
                  src="/logo-origini-rouge.svg"
                  alt="Origini"
                  className="h-10 w-auto"
                />
              </a>
            </div>

            {/* Contact */}
            <div className="flex justify-center gap-6 text-lg tracking-wide">
              <a
                href="tel:+33618127212"
                className="whitespace-nowrap hover:opacity-50 active:opacity-15 transition"
              >
                +33 6 18 12 72 12
              </a>
              <span className="opacity-40">|</span>
              <a
                href="mailto:contact@origini.fr"
                className="hover:opacity-50 active:opacity-15 transition"
              >
                contact@origini.fr
              </a>
            </div>

            {/* Réseaux */}
            <div className="flex justify-end gap-6 text-3xl md:text-4xl">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:opacity-50 active:opacity-15 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="hover:opacity-50 active:opacity-15 transition"
              >
                <FaFacebookF />
              </a>
            </div>
          </div>

          {/* Ligne 2 */}
          <div className="flex justify-center items-center gap-6 text-xs border-t border-[#8E3948]/20 pt-4">
            <span className="opacity-80">© 2025 Origini</span>
            <a href="/cgv" className="hover:opacity-50 active:opacity-15 transition">
              CGV
            </a>
            <a href="/mentions-legales" className="hover:opacity-50 active:opacity-15 transition">
              Mentions légales
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
