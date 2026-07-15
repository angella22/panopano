import { motion } from "framer-motion";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=2000&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative max-w-5xl mx-auto px-6 text-white">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-serif mb-8"
        >
          La elegancia nace del detalle.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-xl text-lg mb-10"
        >
          Piezas únicas diseñadas para trascender generaciones.
        </motion.p>

        <Button>Explorar Colección</Button>
      </div>
    </section>
  );
}
