# Skinware: Reescribiendo el Código de la Belleza

## 🌟 Descripción del Proyecto

**Skinware** es un proyecto de comercio electrónico y marca de cosmética de lujo que fusiona la ciencia de datos y la tecnología con el cuidado de la piel. La plataforma está diseñada para ofrecer una experiencia de usuario moderna, rápida y optimizada, centrada en la personalización y la alta eficacia de sus productos.

Este repositorio contiene el código fuente completo de la aplicación web, construida con el *framework* Next.js.

## 🚀 Tecnologías Utilizadas

El proyecto está desarrollado con un *stack* tecnológico moderno y robusto, ideal para aplicaciones de alto rendimiento:

| Categoría | Tecnología | Propósito |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | Renderizado del lado del servidor (SSR) y generación estática (SSG) para máximo rendimiento y SEO. |
| **Lenguaje** | TypeScript | Tipado estático para código más robusto y fácil de mantener. |
| **Estilos** | Tailwind CSS | Framework CSS utilitario para un desarrollo rápido y diseño responsivo. |
| **Componentes UI** | Radix UI / Shadcn/ui | Componentes de interfaz de usuario accesibles y sin estilos para construir la UI. |
| **Gráficos** | Recharts | Visualización de datos (utilizado en la sección de diagnóstico). |
| **Estado/Formularios** | React Hook Form / Zod | Gestión de formularios y validación de esquemas. |

## ⚙️ Instalación Local

Sigue estos pasos para configurar y ejecutar el proyecto en tu entorno de desarrollo local.

### Prerrequisitos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior) y [pnpm](https://pnpm.io/) como gestor de paquetes.

### 1. Clonar el Repositorio

```bash
git clone [URL_DE_TU_REPOSITORIO]
cd skinware
```

### 2. Instalar Dependencias

El proyecto utiliza `pnpm` para una gestión eficiente de dependencias:

```bash
pnpm install
```

### 3. Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto. Aunque la aplicación puede ejecutarse sin ellas, se recomienda definir la URL base para el correcto funcionamiento del SEO y el sitemap:

```
# .env.local
# URL base del sitio web para SEO (robots.txt, sitemap.xml, metadatos)
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
```

### 4. Ejecutar el Servidor de Desarrollo

Inicia la aplicación en modo desarrollo:

```bash
pnpm dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

### 5. Compilación para Producción

Para generar una versión optimizada para producción, ejecuta:

```bash
pnpm build
```

## 🌐 Despliegue Permanente (Vercel Recomendado)

Dado que el proyecto está construido con Next.js, la plataforma más recomendada para el despliegue es [Vercel](https://vercel.com/), ya que ofrece integración nativa y optimizada.

### 1. Subir a Git

Asegúrate de que tu código esté subido a un repositorio de Git (GitHub, GitLab o Bitbucket).

### 2. Importar Proyecto en Vercel

1.  Inicia sesión en tu cuenta de Vercel.
2.  Haz clic en **"Add New..."** y selecciona **"Project"**.
3.  Selecciona el repositorio de Git donde subiste el código de Skinware.

### 3. Configuración del Proyecto

Vercel detectará automáticamente que es un proyecto Next.js.

*   **Framework Preset:** Next.js
*   **Build Command:** `pnpm build` (o el comando detectado automáticamente)
*   **Output Directory:** `.next`

### 4. Configurar Variables de Entorno en Vercel

Es crucial configurar la variable de entorno `NEXT_PUBLIC_BASE_URL` en la configuración del proyecto en Vercel:

1.  En la configuración del proyecto en Vercel, ve a **"Settings"** -> **"Environment Variables"**.
2.  Agrega una nueva variable:
    *   **Name:** `NEXT_PUBLIC_BASE_URL`
    *   **Value:** `https://[TU_DOMINIO].com` (o el dominio que Vercel te asigne).

### 5. Desplegar

Haz clic en **"Deploy"**. Vercel se encargará de construir y desplegar tu sitio web, asegurando el máximo rendimiento gracias a las optimizaciones de Next.js.

## 🛠️ Estructura del Proyecto

El proyecto sigue la estructura estándar del App Router de Next.js:

```
skinware/
├── app/                  # Rutas y páginas de la aplicación
│   ├── api/              # Rutas de API (ej: /api/chat)
│   ├── [rutas]/          # Rutas de la aplicación (blog, productos, contacto, etc.)
│   ├── layout.tsx        # Layout principal y metadatos globales
│   └── page.tsx          # Página de inicio
├── components/           # Componentes reutilizables de la aplicación
│   ├── ui/               # Componentes de Shadcn/ui (ej: button, card)
├── public/               # Archivos estáticos (imágenes, iconos, etc.)
├── styles/               # Archivos de estilos globales
├── next.config.mjs       # Configuración de Next.js (optimización de imágenes, etc.)
├── package.json          # Dependencias y scripts
└── tsconfig.json         # Configuración de TypeScript
```
