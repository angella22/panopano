import { motion } from "framer-motion";

export function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.5, duration: 1 }}
      className="fixed inset-0 bg-[#3E2723] flex items-center justify-center z-[999]"
    >
      <h1 className="text-white text-4xl font-serif tracking-widest">
        AZÓCAR
      </h1>
    </motion.div>
  );
}
