import { Reveal } from "../animations/Reveals";

export function GallerySection() {
  return (
    <section className="py-32 bg-[#F4EDE4] px-6">
      <div className="max-w-7xl mx-auto">

        <Reveal>
          <h3 className="text-4xl font-serif text-center mb-20">
            Inspiración & Detalle
          </h3>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-10">

          <Reveal>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop"
                alt="Mueble de madera premium"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
                alt="Interior elegante con madera"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1588854337115-1c67d9247e4d?q=80&w=1600&auto=format&fit=crop"
                alt="Mesa de comedor artesanal"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1598300188904-6287d52746d8?q=80&w=1600&auto=format&fit=crop"
                alt="Detalle madera natural"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
