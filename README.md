# Portafolio · Milagros Tongo

Portafolio personal de **Milagros Tongo**, desarrolladora Full Stack y estudiante de Ingeniería de Software (UPC, Lima).

## Stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 18 + TypeScript
- Tailwind CSS + componentes de [shadcn/ui](https://ui.shadcn.com/)
- Framer Motion para animaciones
- i18next (español / inglés)
- [Resend](https://resend.com/) para el formulario de contacto

## Desarrollo local

```bash
npm install
npm run dev   # http://localhost:9002
```

Crea un archivo `.env` con:

```
RESEND_API_KEY=tu_api_key
```

## Despliegue

Desplegado en [Vercel](https://vercel.com/): https://milagros-tongo.vercel.app. Cada push a `main` publica una nueva versión.
Variables de entorno necesarias en Vercel: `RESEND_API_KEY` (y opcionalmente `NEXT_PUBLIC_SITE_URL` con el dominio final).
