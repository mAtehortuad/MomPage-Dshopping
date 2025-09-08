import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const ugcContent = [
  {
    id: 1,
    image: "https://picsum.photos/seed/ugc1/400/600",
    author: "María L.",
    content: "¡Me encanta la calidad! Súper cómodo y el color perfecto 💕"
  },
  {
    id: 2,
    image: "https://picsum.photos/seed/ugc2/400/600",
    author: "Ana C.",
    content: "Excelente para mi hija, talla perfecta y llegó súper rápido ⭐"
  },
  {
    id: 3,
    image: "https://picsum.photos/seed/ugc3/400/600",
    author: "Laura P.",
    content: "Calidad increíble, justo como en las fotos. Totalmente recomendado 👍"
  },
  {
    id: 4,
    image: "https://picsum.photos/seed/ugc4/400/600",
    author: "Sofia M.",
    content: "Mi outfit favorito! Cómodo y elegante para el trabajo 💼"
  }
];

export default function UgcCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ugcContent.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section 
      className="py-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <motion.h2 
        className="text-2xl md:text-3xl font-bold text-[var(--brand-dark)] text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
      >
        Nuestras clientas felices ✨
      </motion.h2>

      <div className="relative overflow-hidden rounded-2xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {ugcContent.map((item, index) => (
            <div key={item.id} className="w-full flex-shrink-0">
              <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-gradient-to-br from-gray-50 to-white">
                <div className="w-full md:w-1/3">
                  <div className="aspect-[3/4] max-w-sm mx-auto overflow-hidden rounded-xl shadow-lg bg-gray-100">
                    <motion.img
                      src={item.image}
                      alt={`Cliente ${item.author}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNsaWVudGU8L3RleHQ+PC9zdmc+';
                      }}
                    />
                  </div>
                </div>
                <div className="w-full md:w-2/3 text-center md:text-left">
                  <motion.blockquote 
                    className="text-lg md:text-xl text-gray-800 mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    "{item.content}"
                  </motion.blockquote>
                  <motion.cite 
                    className="text-[var(--brand-dark)] font-semibold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    — {item.author}
                  </motion.cite>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Indicators */}
        <div className="flex justify-center space-x-2 mt-6">
          {ugcContent.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex 
                  ? 'bg-[var(--brand-primary)]' 
                  : 'bg-gray-300'
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ir a testimonio ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
