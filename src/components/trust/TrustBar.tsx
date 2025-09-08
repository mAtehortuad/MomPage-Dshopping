import { motion } from "framer-motion";

const trustItems = [
  {
    icon: "🚚",
    title: "Envíos 24–48h",
    description: "Entrega rápida"
  },
  {
    icon: "🔁",
    title: "Cambios 15 días",
    description: "Sin complicaciones"
  },
  {
    icon: "💳",
    title: "Pagos seguros",
    description: "SINPE Móvil y tarjetas"
  },
  {
    icon: "💬",
    title: "WhatsApp Soporte",
    description: "Atención personalizada"
  }
];

export default function TrustBar(){
  return (
    <motion.section 
      className="bg-gray-50 rounded-2xl p-6 md:p-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {trustItems.map((item, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center space-y-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-2xl md:text-3xl mb-2">
              {item.icon}
            </div>
            <h3 className="font-semibold text-sm md:text-base text-[var(--brand-dark)]">
              {item.title}
            </h3>
            <p className="text-xs md:text-sm text-gray-600">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
