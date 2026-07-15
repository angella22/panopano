import { Reveal } from "../animations/Reveals";

const steps = [
  {
    title: "Selección de Madera",
    text: "Elegimos maderas nobles cuidadosamente tratadas.",
  },
  {
    title: "Diseño & Boceto",
    text: "Cada pieza comienza como una idea refinada.",
  },
  {
    title: "Fabricación Artesanal",
    text: "Manos expertas transforman materia en arte.",
  },
  {
    title: "Acabado Premium",
    text: "Detalles finales que garantizan durabilidad.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-32 bg-light px-6">
      <div className="max-w-6xl mx-auto">

        <Reveal>
          <h3 className="text-4xl font-serif text-center mb-20">
            Nuestro Proceso
          </h3>
        </Reveal>

        <div className="relative border-l border-accent/30 ml-6 space-y-16">
          {steps.map((step, index) => (
            <Reveal key={index} delay={index * 0.2}>
              <div className="ml-10">
                <div className="absolute -left-3 w-6 h-6 bg-accent rounded-full" />
                <h4 className="font-semibold text-lg mb-2">
                  {step.title}
                </h4>
                <p className="text-[#6D4C41] max-w-lg">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
