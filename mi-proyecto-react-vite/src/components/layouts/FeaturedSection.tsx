export function FeaturedSection() {
  return (
    <section className="py-28 px-6 max-w-7xl mx-auto">
      <h3 className="text-3xl font-serif text-center mb-16">
        Colección Destacada
      </h3>

      <div className="grid md:grid-cols-3 gap-10">
        {["Sofá Roble", "Mesa Artesanal", "Biblioteca Clásica"].map((item) => (
          <div
            key={item}
            className="bg-light p-8 rounded-xl shadow-md hover:shadow-2xl
            transition-all duration-300 hover:-translate-y-2"
          >
            <div className="h-56 bg-cover bg-center rounded-lg mb-6"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1582582494700-6f96a9f3e0b3?auto=format&fit=crop&w=800&q=80')",
              }}
            />

            <h4 className="font-semibold mb-3">{item}</h4>
            <p className="text-sm text-[#6D4C41]">
              Diseño atemporal con acabados premium.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
