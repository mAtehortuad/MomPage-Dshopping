import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/hero/Hero";
import CategoryTile from "@/components/categories/CategoryTile";
import ProductGrid from "@/components/product/ProductGrid";
import TrustBar from "@/components/trust/TrustBar";
import UgcCarousel from "@/components/carousel/UgcCarousel";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { Section } from "@/components/ui/Section";

const categories = [
  {
    title: "Mujer",
    image: "https://picsum.photos/seed/mujer/800/600",
    anchor: "#mujer"
  },
  {
    title: "Bebé 0–24m",
    image: "https://picsum.photos/seed/bebe/800/600",
    anchor: "#bebe"
  },
  {
    title: "2–6 años",
    image: "https://picsum.photos/seed/26/800/600",
    anchor: "#ninos-26"
  },
  {
    title: "7–12 años",
    image: "https://picsum.photos/seed/712/800/600",
    anchor: "#ninos-712"
  },
  {
    title: "Uniformes",
    image: "https://picsum.photos/seed/uniformes/800/600",
    anchor: "#uniformes"
  },
  {
    title: "Ofertas",
    image: "https://picsum.photos/seed/ofertas/800/600",
    anchor: "#ofertas"
  }
];

export default function Home(){
  return (
    <>
      <Helmet>
        <title>D'shopping - Moda para Mujeres y Niños en Costa Rica</title>
        <meta name="description" content="Descubre la nueva colección D'shopping con moda alegre y confiable para mujeres, niñas y niños. Envíos 24-48h, cambios fáciles y pagos con SINPE Móvil." />
        <meta property="og:title" content="D'shopping - Moda para Mujeres y Niños" />
        <meta property="og:description" content="Nueva colección con envíos 24-48h y cambios fáciles en Costa Rica" />
        <meta property="og:type" content="website" />
        <meta name="keywords" content="moda, ropa mujer, ropa niños, Costa Rica, SINPE Móvil, envíos rápidos" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <TopBar />
        <Header />
        
        <main className="max-w-7xl mx-auto container-padding space-y-16 py-8">
          <Hero />

          <Section id="categorias">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--brand-dark)] mb-8 text-center">
                Compra por categoría
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                {categories.map((category, index) => (
                  <CategoryTile
                    key={category.title}
                    title={category.title}
                    image={category.image}
                    anchor={category.anchor}
                    delay={index * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          </Section>

          <Section id="nuevo">
            <ProductGrid title="Novedades de la semana" />
          </Section>

          <Section id="mas-vendidos">
            <ProductGrid title="Más vendidos" />
          </Section>

          <Section>
            <TrustBar />
          </Section>

          <Section>
            <UgcCarousel />
          </Section>

          <Section>
            <motion.div 
              className="bg-gradient-to-r from-[var(--brand-primary)]/10 to-[var(--brand-accent)]/10 rounded-2xl p-8 md:p-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
            >
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-[var(--brand-dark)] mb-4">
                    ¡10% OFF en tu primera compra! 🎉
                  </h3>
                  <p className="text-gray-700 mb-8 text-lg">
                    Únete a nuestra familia D'shopping y recibe tu cupón de descuento por email.
                  </p>
                </motion.div>
                
                <motion.div
                  className="max-w-md mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <NewsletterForm />
                </motion.div>
              </div>
            </motion.div>
          </Section>

          <Section>
            <motion.div 
              className="bg-[var(--brand-dark)] text-white rounded-2xl p-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl md:text-2xl font-bold mb-4">
                ¿Necesitas ayuda con tallas o tienes dudas?
              </h3>
              <p className="mb-6 text-white/90">
                Nuestro equipo está listo para ayudarte por WhatsApp
              </p>
              <motion.a
                href="https://wa.me/50688889999"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                💬 Chatear con nosotros
              </motion.a>
            </motion.div>
          </Section>
        </main>

        <Footer />
      </div>
    </>
  );
}
