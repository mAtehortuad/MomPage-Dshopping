import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useState } from "react";

type Props = { 
  name: string; 
  price: number; 
  image: string; 
  badge?: string;
  delay?: number;
};

export default function ProductCard({ name, price, image, badge, delay = 0 }: Props){
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = () => {
    setIsLoading(true);
    // Simular agregado al carrito
    setTimeout(() => {
      setIsLoading(false);
      // Aquí iría la lógica real del carrito y toast
      console.log(`Agregado: ${name}`);
    }, 500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -5 }}
      className="group rounded-2xl border border-gray-100 p-4 bg-white shadow-sm hover:shadow-md transition-all duration-200"
    >
      <div className="relative overflow-hidden rounded-xl bg-gray-100">
        {badge && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + 0.1 }}
            className="absolute left-3 top-3 z-10 bg-[var(--brand-primary)] text-[var(--brand-dark)] text-xs font-semibold px-3 py-1 rounded-full shadow-sm"
          >
            {badge}
          </motion.span>
        )}
        <div className="aspect-[3/4] overflow-hidden">
          <img 
            src={image} 
            alt={name} 
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" 
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNiIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbiBubyBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==';
            }}
          />
        </div>
      </div>
      
      <div className="mt-4 space-y-2">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 min-h-[2.5rem]">
          {name}
        </h3>
        <p className="text-lg font-bold text-[var(--brand-dark)]">
          ₡{price.toLocaleString()}
        </p>
        <Button 
          className="w-full mt-3" 
          onClick={handleAddToCart}
          disabled={isLoading}
          aria-label={`Agregar ${name} al carrito`}
        >
          {isLoading ? "Agregando..." : "Agregar"}
        </Button>
      </div>
    </motion.div>
  );
}
