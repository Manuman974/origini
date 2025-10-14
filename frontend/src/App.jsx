import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";
import Reveal from "./components/Reveal";
import Prestations from "./components/Prestations";
import MenuSection from "./components/MenuSection"; // vérifie la casse du fichier

export default function App() {
  return (
    <main className="bg-crema text-olive">
      {/* NAVBAR : gère sa propre largeur (souvent full-bleed) */}
      <Navbar />

      {/* HERO : section visuelle plein écran */}
      <section id="hero" className="full-bleed">
        <Hero />
      </section>

      {/* À PROPOS */}
      <section id="prestations" className="bg-crema section-padding">
  <div className="section-inner">
    <Prestations />
  </div>
</section>

      {/* MENU (accordéon épuré), le composant ne gère pas la largeur */}
      <section id="menu" className="full-bleed bg-white section-padding">
        <div className="section-inner">
          <MenuSection />
        </div>
      </section>

      {/* GALERIE */}
      <section id="gallery" className="full-bleed p-0 m-0 bg-[#51816B]">
  <Gallery />
</section>


      {/* AVIS : fond vert en overlay dans la section */}
      <section id="reviews" className="full-bleed bg-[#F6EFD7] section-padding">
  <div className="section-inner">
    <Reviews />
  </div>
</section>

{/* CONTACT */}
<section
  id="contact"
  className="full-bleed bg-[#51816B] text-[#F6EFD7] py-16 md:py-24 m-0"
>
  <div className="section-inner">
    <ContactForm />
  </div>
</section>

{/* FOOTER */}
<footer className="full-bleed mt-0 md:mt-48">
  <Footer />
</footer>
    </main>
  );
}
