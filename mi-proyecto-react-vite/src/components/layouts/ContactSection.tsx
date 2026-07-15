import { Reveal } from "../animations/Reveals";

export function ContactSection() {
  return (
    <section className="py-32 bg-primary text-white px-6">
      <div className="max-w-4xl mx-auto text-center">

        <Reveal>
          <h3 className="text-4xl font-serif mb-10">
            Hablemos de tu próximo espacio.
          </h3>
        </Reveal>

        <Reveal delay={0.3}>
          <form className="grid gap-6 mt-10">
            <input
              className="p-4 rounded-md text-primary"
              placeholder="Nombre"
            />
            <input
              className="p-4 rounded-md text-primary"
              placeholder="Correo electrónico"
            />
            <textarea
              className="p-4 rounded-md text-primary"
              placeholder="Cuéntanos qué necesitas"
              rows={5}
            />
            <button
              className="bg-accent py-4 rounded-md hover:bg-white hover:text-primary transition-all duration-300"
            >
              Enviar Consulta
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
