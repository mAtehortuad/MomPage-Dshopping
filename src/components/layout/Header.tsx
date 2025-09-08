import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Header(){
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`sticky top-0 z-40 backdrop-blur transition-all duration-200 ${
        isScrolled 
          ? 'bg-white/95 border-b shadow-sm h-14' 
          : 'bg-white/80 border-b h-16'
      }`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto container-padding h-full flex items-center justify-between">
        <motion.a 
          href="/" 
          className="flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="w-8 h-8 bg-[var(--brand-primary)] rounded-full flex items-center justify-center font-bold text-[var(--brand-dark)]">
            D
          </div>
          <span className="font-bold text-[var(--brand-dark)] text-lg">D'shopping</span>
        </motion.a>
        
        <nav className="hidden md:flex items-center gap-6 text-sm" role="navigation">
          <a href="#mujer" className="hover:opacity-80 transition-opacity">Mujer</a>
          <a href="#kids" className="hover:opacity-80 transition-opacity">Niñas y niños</a>
          <a href="#nuevo" className="hover:opacity-80 transition-opacity">Nuevo</a>
          <a href="#ofertas" className="hover:opacity-80 transition-opacity">Ofertas</a>
        </nav>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            aria-label="Buscar productos"
            className="p-2"
          >
            🔎
          </Button>
          <Button 
            variant="secondary" 
            aria-label="Ver carrito de compras"
            className="p-2"
          >
            🛒
          </Button>
          <Button 
            variant="ghost" 
            aria-label="Contactar por WhatsApp"
            className="p-2"
          >
            💬
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
