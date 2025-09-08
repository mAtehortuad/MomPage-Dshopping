# 🛍️ D'shopping Landing Page

Plataforma de e-commerce enfocada en **Ropa de Mujer** y **Ropa para Niñas/Niños** en Costa Rica, construida con React, TypeScript y Vite.

## ✨ Características

- 🎨 **Diseño moderno** con animaciones sutiles usando Framer Motion
- 📱 **Totalmente responsive** con Tailwind CSS
- ♿ **Accesible** con soporte para lectores de pantalla y navegación por teclado
- 🚀 **Performance optimizada** con lazy loading y componentes eficientes
- 🛒 **Estado de carrito** con Zustand y persistencia local
- 📧 **Formulario newsletter** con validación usando React Hook Form + Zod
- 🧪 **Testing** configurado con Vitest y React Testing Library
- 🔧 **Linting y formateo** con ESLint + Prettier + Husky

## 🏗️ Stack Tecnológico

- **Frontend**: React 19 + TypeScript + Vite
- **Estilos**: Tailwind CSS con variables CSS customizadas
- **Animaciones**: Framer Motion
- **Estado**: Zustand
- **Formularios**: React Hook Form + Zod
- **Ruteo**: React Router v6
- **SEO**: React Helmet Async
- **Testing**: Vitest + React Testing Library
- **Calidad**: ESLint + Prettier + Husky

## 🚀 Inicio Rápido

### Requisitos

- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd dshopping-landing

# Instalar dependencias
npm install

# Configurar variables de entorno
cp env.example .env

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo
npm run preview      # Preview de build

# Build y deploy
npm run build        # Build para producción
npm run typecheck    # Verificar tipos TypeScript

# Calidad de código
npm run lint         # Verificar linting
npm run lint:fix     # Corregir problemas automáticamente
npm run test         # Ejecutar tests
```

## 🏛️ Arquitectura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── layout/         # Header, Footer, TopBar
│   ├── hero/           # Sección hero
│   ├── categories/     # Tiles de categorías
│   ├── product/        # Cards y grids de productos
│   ├── trust/          # Barra de confianza
│   ├── carousel/       # Carrusel UGC
│   ├── forms/          # Formularios (newsletter)
│   └── ui/             # Componentes base (Button, Input)
├── pages/              # Páginas principales
├── lib/                # Utilidades y configuración
├── store/              # Estado global (Zustand)
├── styles/             # Estilos globales
├── assets/             # Imágenes y recursos
└── utils/              # Funciones utilitarias
```

## 🎨 Colores de Marca

```css
:root {
  --brand-primary: #F4C542;  /* Amarillo D'shopping */
  --brand-dark: #0B1B3B;     /* Azul oscuro */
  --brand-accent: #E91E63;   /* Magenta */
  --brand-bg: #FFFFFF;       /* Fondo */
}
```

## 📱 Categorías Implementadas

### Principales
- **Mujer**: Ropa femenina (blusas, vestidos, pantalones)
- **Bebé 0-24m**: Ropa para bebés
- **2-6 años**: Ropa infantil temprana
- **7-12 años**: Ropa para niños en edad escolar
- **Uniformes**: Uniformes escolares
- **Ofertas**: Productos en promoción

> ⚠️ **Nota**: La sección "Hombre" no está implementada por decisión de negocio.

## 🧩 Cómo Extender

### Agregar una Nueva Categoría

1. **Actualizar constantes**:
```typescript
// src/lib/constants.ts
export const CATEGORIES = {
  // ... existentes
  NUEVA_CATEGORIA: "nueva-categoria",
} as const;
```

2. **Agregar a la página Home**:
```typescript
// src/pages/Home.tsx
const categories = [
  // ... existentes
  {
    title: "Nueva Categoría",
    image: "url-de-imagen",
    anchor: "#nueva-categoria"
  }
];
```

### Agregar Nueva Sección

1. **Crear componente**:
```typescript
// src/components/nueva-seccion/NuevaSeccion.tsx
import { motion } from "framer-motion";

export default function NuevaSeccion() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Contenido */}
    </motion.section>
  );
}
```

2. **Importar en Home**:
```typescript
// src/pages/Home.tsx
import NuevaSeccion from "@/components/nueva-seccion/NuevaSeccion";

// Dentro del main
<Section>
  <NuevaSeccion />
</Section>
```

### Conectar API Real

1. **Configurar TanStack Query** (ya incluido):
```typescript
// src/lib/api.ts
import { useQuery } from '@tanstack/react-query';

export const useProductos = () => {
  return useQuery({
    queryKey: ['productos'],
    queryFn: () => fetch('/api/productos').then(res => res.json())
  });
};
```

2. **Usar en componentes**:
```typescript
// src/components/product/ProductGrid.tsx
const { data: productos, isLoading } = useProductos();
```

## 🖼️ Control de Imágenes

### Componente OptimizedImage

Todas las imágenes utilizan el componente `OptimizedImage` que incluye:

```typescript
<OptimizedImage
  src="imagen.jpg"
  alt="Descripción"
  aspectRatio="3-4"  // square, 4-3, 3-4, 16-9
  fallbackText="Texto del fallback"
  loading="lazy"
/>
```

### Características de Imágenes

- **Aspect ratios consistentes**: `square`, `4-3`, `3-4`, `16-9`
- **Loading states**: Shimmer effect mientras cargan
- **Error handling**: Fallback automático con SVG
- **Lazy loading**: Mejora performance
- **Responsive**: Se adaptan a cualquier tamaño
- **Optimización automática**: WebP cuando esté disponible

### CSS Classes Disponibles

```css
.aspect-square    /* 1:1 */
.aspect-4-3       /* 4:3 landscape */
.aspect-3-4       /* 3:4 portrait */
.aspect-16-9      /* 16:9 wide */

.loading-shimmer  /* Efecto de carga */
.card-shadow      /* Sombra estándar */
.card-shadow-hover /* Sombra en hover */
.container-padding /* Padding responsive */
.section-spacing  /* Spacing de secciones */
```

## 🔧 Configuración Avanzada

### PWA (Deshabilitada por defecto)

Para habilitar PWA:

1. Instalar `vite-plugin-pwa`
2. Configurar en `vite.config.ts`
3. Cambiar `VITE_ENABLE_PWA=true` en `.env`

### Analytics

Configurar Google Analytics:

1. Obtener GA4 Tracking ID
2. Agregar a `.env`: `VITE_GA_TRACKING_ID=G-XXXXXXXXXX`
3. Los eventos ya están preparados en `src/lib/analytics.ts`

### Integración con SINPE Móvil

Los placeholder están listos en:
- Variables de entorno
- Componentes de pago (por implementar)
- Formularios de checkout (por implementar)

## 🧪 Testing

```bash
# Ejecutar todos los tests
npm run test

# Tests en modo watch
npm run test:watch

# Coverage
npm run test:coverage
```

Tests incluidos:
- ✅ Home page rendering
- ✅ ProductCard interactions
- ✅ Hero component
- ✅ Form validations

## 📈 Performance

### Optimizaciones Implementadas

- **Lazy loading** de imágenes con loading states
- **Code splitting** automático con Vite
- **Animations optimizadas** con `prefers-reduced-motion`
- **Bundle size tracking** en builds
- **Preconnect** a servicios externos
- **Responsive images** con aspect ratios consistentes
- **Fallback images** automáticos en caso de error
- **Shimmer loading** para mejor UX
- **CSS optimizado** con clases utilitarias y componentes

### Métricas Objetivo

- **LCP**: < 2.5s (desktop), < 4s (mobile)
- **FID**: < 100ms
- **CLS**: < 0.1
- **Lighthouse Score**: > 90

## 🌍 Internacionalización

Preparado para i18n (aunque implementado solo en español):

```typescript
// Futuro: src/lib/i18n.ts
export const messages = {
  es: {
    'hero.title': 'Vístete de alegría ✨',
    // ...
  }
};
```

## 🔒 Seguridad

- **Sanitización** de inputs con Zod
- **CSP headers** recomendados
- **Validación client-side y server-side**
- **Rate limiting** en formularios

## 🚧 Roadmap

### Próximas Características

1. **Carrito funcional** con checkout completo
2. **Autenticación** de usuarios
3. **Wishlist** y favoritos
4. **Reviews** de productos
5. **Chat en vivo** con WhatsApp API
6. **Sistema de recomendaciones**
7. **Programa de fidelidad**

### Integraciones Planeadas

- **SINPE Móvil API**
- **Pasarela de pagos** (tarjetas)
- **Sistema de inventario**
- **CRM** para gestión de clientes
- **Email marketing** automatizado

## 🤝 Contribuir

1. Fork del proyecto
2. Crear feature branch: `git checkout -b feature/nueva-feature`
3. Commit cambios: `git commit -m 'Agregar nueva feature'`
4. Push branch: `git push origin feature/nueva-feature`
5. Crear Pull Request

### Estándares de Código

- **TypeScript estricto**
- **Convenciones de naming** en inglés (código) y español (UI)
- **Componentes funcionales** únicamente
- **Tests** para features nuevas
- **Accesibilidad** AA mínimo

## 📞 Soporte

- **Email**: info@dshopping.cr
- **WhatsApp**: +506 8888-9999
- **Issues**: [GitHub Issues](repo-url/issues)

## 📄 Licencia

Código propietario - D'shopping © 2025

---

**¡Desarrollado con ❤️ para la comunidad costarricense!**