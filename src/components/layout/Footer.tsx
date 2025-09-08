import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer 
      className="bg-[var(--brand-dark)] text-white mt-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto container-padding py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[var(--brand-primary)] rounded-full flex items-center justify-center font-bold text-[var(--brand-dark)]">
                D
              </div>
              <span className="font-bold text-lg">D'shopping</span>
            </div>
            <p className="text-sm text-gray-300">
              Moda alegre y confiable para mujeres, niñas y niños en Costa Rica.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Categorías</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#mujer" className="text-gray-300 hover:text-white transition-colors">Mujer</a></li>
              <li><a href="#bebe" className="text-gray-300 hover:text-white transition-colors">Bebé 0-24m</a></li>
              <li><a href="#ninos-26" className="text-gray-300 hover:text-white transition-colors">2-6 años</a></li>
              <li><a href="#ninos-712" className="text-gray-300 hover:text-white transition-colors">7-12 años</a></li>
              <li><a href="#uniformes" className="text-gray-300 hover:text-white transition-colors">Uniformes</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Ayuda</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#guia-tallas" className="text-gray-300 hover:text-white transition-colors">Guía de tallas</a></li>
              <li><a href="#como-comprar" className="text-gray-300 hover:text-white transition-colors">Cómo comprar</a></li>
              <li><a href="#envios" className="text-gray-300 hover:text-white transition-colors">Envíos y devoluciones</a></li>
              <li><a href="#politicas" className="text-gray-300 hover:text-white transition-colors">Políticas</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>📍 San José, Costa Rica</li>
              <li>📞 +506 2222-3333</li>
              <li>💬 WhatsApp: +506 8888-9999</li>
              <li>✉️ info@dshopping.cr</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2025 D'shopping. Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#privacidad" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#terminos" className="hover:text-white transition-colors">Términos</a>
            <a href="#cookies" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
