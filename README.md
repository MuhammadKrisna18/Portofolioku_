# Muhammad Krisna - Portafolio Personal

Un sitio web de portafolio personal moderno, estático y de carga ultrarrápida que muestra mis habilidades, proyectos y antecedentes como estudiante de Ingeniería Informática en el Institut Teknologi Sepuluh Nopember (ITS).

## 🚀 Características

- **UI/UX Moderno**: Construido con HTML, CSS (modular) y JS, utilizando principios de diseño modernos (Tipografía premium Plus Jakarta Sans, colores oscuros formales).
- **Rendimiento Ultrarrápido**: 100% estático, sin animaciones pesadas ni emojis, lo que garantiza tiempos de carga casi instantáneos y un aspecto muy profesional.
- **Diseño Responsivo**: Totalmente optimizado para visualización en teléfonos móviles, tabletas y computadoras de escritorio.
- **Escaparate de Proyectos**: Una sección dedicada para destacar sistemas y diseños de arquitectura de software (Clean Architecture, DDD, FastAPI, Laravel).

## 🛠️ Stack Tecnológico

- **Frontend**: HTML5, CSS3 (Modularizado), JavaScript (Vanilla)
- **Herramienta de Construcción**: Vite (para la optimización del bundle y servidor de desarrollo rápido)

## 📂 Estructura del Proyecto

```text
/
├── css/                  # Archivos CSS modulares para varios componentes
├── index.html            # Archivo HTML principal
├── package.json          # Dependencias y scripts de NPM (Vite)
├── script.js             # Lógica JavaScript principal
└── style.css             # Hoja de estilos principal que importa todos los módulos CSS
```

## 🛠️ Desarrollo Local

Este proyecto utiliza Vite como herramienta de construcción. Para ejecutarlo localmente:

1. Asegúrate de tener instalado [Node.js](https://nodejs.org/).
2. Abre la terminal en el directorio del proyecto e instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
4. Abre la URL que aparece en la terminal (generalmente `http://localhost:5173` o `http://127.0.0.1:5500` si usas Live Server).

Para construir la versión de producción (minificar y optimizar archivos CSS/JS/HTML):
```bash
npm run build
```

La versión optimizada y lista para producción se generará automáticamente en la carpeta `dist/`.

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.
