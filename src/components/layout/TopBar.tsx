import { motion } from "framer-motion";

export default function TopBar(){
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full bg-[var(--brand-dark)] text-white text-xs py-2 text-center"
    >
      Envíos 24–48h · Cambios fáciles 15 días · Pagá con SINPE Móvil
    </motion.div>
  );
}
