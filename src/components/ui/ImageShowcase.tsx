import { OptimizedImage } from './OptimizedImage';
import { motion } from 'framer-motion';

export function ImageShowcase() {
  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Imagen cuadrada */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
      >
        <OptimizedImage
          src="https://picsum.photos/400/400"
          alt="Imagen cuadrada de ejemplo"
          aspectRatio="square"
          fallbackText="Imagen cuadrada"
        />
      </motion.div>

      {/* Imagen 4:3 */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
      >
        <OptimizedImage
          src="https://picsum.photos/800/600"
          alt="Imagen 4:3 de ejemplo"
          aspectRatio="4-3"
          fallbackText="Imagen 4:3"
        />
      </motion.div>

      {/* Imagen 3:4 (vertical) */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
      >
        <OptimizedImage
          src="https://picsum.photos/600/800"
          alt="Imagen 3:4 de ejemplo"
          aspectRatio="3-4"
          fallbackText="Imagen 3:4"
        />
      </motion.div>

      {/* Imagen 16:9 */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
      >
        <OptimizedImage
          src="https://picsum.photos/1600/900"
          alt="Imagen 16:9 de ejemplo"
          aspectRatio="16-9"
          fallbackText="Imagen 16:9"
        />
      </motion.div>
    </motion.div>
  );
}
