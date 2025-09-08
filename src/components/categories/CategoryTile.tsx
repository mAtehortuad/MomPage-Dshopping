import { motion } from "framer-motion";

type Props = { 
  title: string; 
  image: string; 
  anchor?: string;
  delay?: number;
};

export default function CategoryTile({ title, image, anchor = "#", delay = 0 }: Props){
  return (
    <motion.a 
      href={anchor} 
      className="group relative block overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] focus:ring-offset-2" 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <img 
          src={image} 
          alt={`Categoría ${title}`} 
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" 
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkNhdGVnb3LDrWE8L3RleHQ+PC9zdmc+';
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/40 transition-all duration-300" />
      <motion.div 
        className="absolute bottom-4 left-4 right-4"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: delay + 0.1 }}
      >
        <h3 className="text-white text-lg md:text-xl font-semibold drop-shadow-lg">
          {title}
        </h3>
      </motion.div>
    </motion.a>
  );
}
