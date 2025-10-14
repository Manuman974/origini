export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bouton: {
          DEFAULT: "#51816B",    // couleur normale
          hover: "#2D5744",      // hover
          active: "#204232",     // click
        },
        crema: "#F6EFD7",        // fond
        aubergine: "#8E3948",    // titres
        gris: "#525252",         // texte
    brand: "#8E3948",
    brandText: "#F6EFD7"
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        display: ['Italiana', 'serif'],
      },

      container: { center: true, padding: "1rem" }
    }
  },
  plugins: []
}


