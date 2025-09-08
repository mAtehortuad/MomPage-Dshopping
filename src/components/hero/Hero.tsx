import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function Hero(){
  return (
    <section className="relative isolate overflow-hidden rounded-2xl">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-dark)]" />
      
      {/* Hero content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.35, delay: 0.1 }}
        className="relative flex items-center min-h-[60vh] px-8 py-16"
      >
        <div className="max-w-6xl mx-auto text-white w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Vístete de alegría ✨
            </h1>
            <p className="mt-4 max-w-xl text-lg md:text-xl text-white/90">
              Nueva colección D'shopping — Moda para mujeres y niñas/niños que inspira confianza.
            </p>
          </motion.div>
          
          <motion.div 
            className="mt-8 flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-white text-[var(--brand-dark)] hover:bg-gray-100 px-8 py-4 text-base font-bold">
                Comprar Mujer
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="ghost" 
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-base font-bold"
              >
                Ver Novedades
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
    </section>
  );
}
