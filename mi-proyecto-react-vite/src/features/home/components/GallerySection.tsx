import { Reveal } from "../../animations/Reveals";

const images = [
  "https://images.unsplash.com/photo-1616627981451-cc8e3e0fbb74?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1582582494700-6f96a9f3e0b3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1598300188904-6287d52746d8?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1200&q=80",
];

export function GallerySection() {
  return (
    <section className="py-32 bg-soft px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h3 className="text-4xl font-serif text-center mb-20">
            Inspiración & Detalle
          </h3>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8">
          {images.map((src, i) => (
            <Reveal key={i} delay={i * 0.2}>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={src}
                  className="hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}