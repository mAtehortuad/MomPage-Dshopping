import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  badge?: string;
};

type Props = {
  products?: Product[];
  title?: string;
};

// Datos mock para demo
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Blusa Floral Elegante",
    price: 18990,
    image: "https://picsum.photos/seed/blusa1/600/800",
    badge: "Nuevo"
  },
  {
    id: 2,
    name: "Vestido Casual Verano",
    price: 24990,
    image: "https://picsum.photos/seed/vestido1/600/800",
  },
  {
    id: 3,
    name: "Conjunto Deportivo Niña",
    price: 15990,
    image: "https://picsum.photos/seed/conjunto1/600/800",
    badge: "Oferta"
  },
  {
    id: 4,
    name: "Pantalón Jean Clásico",
    price: 19990,
    image: "https://picsum.photos/seed/jean1/600/800",
  },
  {
    id: 5,
    name: "Camiseta Estampada Niño",
    price: 12990,
    image: "https://picsum.photos/seed/camiseta1/600/800",
    badge: "Nuevo"
  },
  {
    id: 6,
    name: "Falda Plisada Moderna",
    price: 16990,
    image: "https://picsum.photos/seed/falda1/600/800",
  },
  {
    id: 7,
    name: "Sweater Tejido Suave",
    price: 22990,
    image: "https://picsum.photos/seed/sweater1/600/800",
  },
  {
    id: 8,
    name: "Shorts Deportivos Niña",
    price: 11990,
    image: "https://picsum.photos/seed/shorts1/600/800",
    badge: "Oferta"
  }
];

export default function ProductGrid({ products = mockProducts, title }: Props){
  return (
    <div className="space-y-6">
      {title && (
        <motion.h2 
          className="text-2xl md:text-3xl font-bold text-[var(--brand-dark)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
        >
          {title}
        </motion.h2>
      )}
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map((product, index) => (
          <ProductCard 
            key={product.id} 
            name={product.name}
            price={product.price}
            image={product.image}
            badge={product.badge}
            delay={index * 0.05}
          />
        ))}
      </div>
    </div>
  );
}
