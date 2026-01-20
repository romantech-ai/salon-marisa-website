# Salón de Belleza y Bienestar Marisa

Landing page premium para el Salón de Belleza y Bienestar Marisa en Alcázar de San Juan.

## Stack Tecnológico

- **Framework:** Next.js 14 (App Router)
- **Estilos:** Tailwind CSS 3.4
- **Animaciones:** Framer Motion
- **Iconos:** Lucide React
- **Tipografías:** Inter + Playfair Display

## Desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar servidor de producción
npm start
```

## Deploy

El proyecto está configurado para deploy en Vercel:

```bash
vercel --prod
```

## Estructura del Proyecto

```
salon-marisa-website/
├── app/                    # App Router de Next.js
│   ├── layout.tsx          # Layout con SEO
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales
├── components/
│   ├── sections/           # Secciones de la landing
│   │   ├── Hero.tsx        # Hero con video
│   │   ├── Services.tsx    # Servicios
│   │   ├── Gallery.tsx     # Galería
│   │   ├── Testimonials.tsx# Testimonios
│   │   ├── About.tsx       # Sobre nosotros
│   │   ├── Pricing.tsx     # Tarifas
│   │   ├── FAQ.tsx         # Preguntas frecuentes
│   │   └── Contact.tsx     # Contacto
│   └── shared/             # Componentes compartidos
│       ├── Navbar.tsx      # Navegación
│       ├── Footer.tsx      # Footer
│       └── WhatsAppButton.tsx
├── lib/
│   ├── constants.ts        # Datos del negocio
│   └── utils.ts            # Utilidades
└── public/                 # Assets estáticos
```

## Información del Negocio

- **Nombre:** Salón de Belleza y Bienestar Marisa
- **Dirección:** Calle Dr. Creus, 24, 13600 Alcázar de San Juan
- **Teléfono:** 657 82 23 38
- **Valoración:** 4.9/5 (111 reseñas)

---

Diseñado por [Román Tech](https://romantech.es)
