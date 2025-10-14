import { useState } from "react";
import { api } from "../lib/api";
import Reveal from "./Reveal";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await api.post("/contact", form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <Reveal>
        <h2 className="text-center text-4xl md:text-5xl font-display mb-10">
          Nous contacter
        </h2>
      </Reveal>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 max-w-2xl mx-auto"
        aria-label="Formulaire de contact"
      >
        <Reveal delay={100}>
          <div className="flex flex-col">
            <label htmlFor="name" className="mb-1 text-sm uppercase tracking-wide">
              Nom
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className="bg-transparent border-b border-[#F6EFD7] focus:outline-none focus:border-white/80 transition placeholder:text-[#F6EFD7]/50"
              placeholder="Votre nom"
            />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="flex flex-col">
            <label htmlFor="email" className="mb-1 text-sm uppercase tracking-wide">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className="bg-transparent border-b border-[#F6EFD7] focus:outline-none focus:border-white/80 transition placeholder:text-[#F6EFD7]/50"
              placeholder="Votre adresse email"
            />
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="flex flex-col">
            <label htmlFor="message" className="mb-1 text-sm uppercase tracking-wide">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows="5"
              value={form.message}
              onChange={handleChange}
              className="bg-transparent border-b border-[#F6EFD7] focus:outline-none focus:border-white/80 transition placeholder:text-[#F6EFD7]/50 resize-none"
              placeholder="Votre message"
            />
          </div>
        </Reveal>

        <Reveal delay={400}>
          <button
            type="submit"
            className="btn-secondary self-start mt-4"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Envoi en cours..." : "Envoyer"}
          </button>
        </Reveal>

        {status === "success" && (
          <p className="text-sm text-[#F6EFD7]/80 mt-2">
            Merci pour votre message. Nous vous répondrons rapidement.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-200 mt-2">
            Une erreur s’est produite. Veuillez réessayer plus tard.
          </p>
        )}
      </form>
    </>
  );
}
