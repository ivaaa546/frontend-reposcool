# ✨ ReposCool (Frontend) — Directorio Editorial de Software y Herramientas IA

**ReposCool** es un directorio editorial y visualmente curado para descubrir proyectos de software excepcionales, herramientas de IA, repositorios y utilidades web. Diseñado bajo un enfoque donde la curaduría y la experiencia visual priman sobre el volumen.

🔗 **Repositorio Backend:** [ivaaa546/backend-reposcool](https://github.com/ivaaa546/backend-reposcool)

---

## Características Principales

- 🔍 **Exploración en Tiempo Real:** Búsqueda instantánea y filtrado reactivo por categorías y etiquetas técnicas.
- 📰 **Fichas de Detalle Dedicadas (`/p/[slug]`):** Visualización rica de metadatos, contexto sintetizado, capturas y enlaces directos al código o demo original.
- 🤖 **Panel de Curaduría Asistida por IA:** Interfaz de administración que permite enriquecer, resumir y categorizar nuevas herramientas automáticamente junto con el backend.
- 🎨 **Sistema de Diseño Propio:** Estética editorial con CSS nativo/modular, tipografía cuidada y micro-interacciones fluidas sin dependencias pesadas de UI.

---

## 🛠️ Stack Tecnológico

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Formularios & Validación:** React Hook Form, Zod (`@hookform/resolvers`)
- **Estilos & Iconografía:** CSS Modular / Nativo, Lucide Icons (`lucide-react`)

---

## 🚀 Instalación y Puesta en Marcha

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/ivaaa546/frontend-reposcool.git
   cd frontend-reposcool
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Copia el archivo de ejemplo y configura la URL de la API backend:
   ```bash
   cp .env.example .env.local
   ```

4. **Iniciar el servidor de desarrollo (puerto 3001):**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3001](http://localhost:3001) en tu navegador.
