# 🚀 Mi Proyecto React + Vite

Aplicación web profesional desarrollada con React 18 y Vite 5.

## 📋 Requisitos Previos

- Node.js >= 18.0.0
- npm >= 9.0.0 o yarn >= 1.22.0

## 🛠️ Instalación

```bash
# Clonar el repositorio (si aplica)
git clone <url-del-repositorio>

# Navegar al directorio del proyecto
cd mi-proyecto-react-vite

# Instalar dependencias
npm install
```

## 🚀 Comandos Disponibles

```bash
# Modo desarrollo
npm run dev

# Build de producción
npm run build

# Preview de producción
npm run preview

# Linting
npm run lint
npm run lint:fix

# Formatear código
npm run format
```

## 📁 Estructura del Proyecto

```
mi-proyecto-react-vite/
├── src/
│   ├── components/      # Componentes reutilizables
│   ├── pages/          # Páginas/Vistas
│   ├── hooks/          # Custom hooks
│   ├── services/       # Servicios y API
│   ├── utils/          # Utilidades
│   ├── context/        # Context API
│   ├── styles/         # Estilos globales
│   ├── assets/         # Assets estáticos
│   ├── routes/         # Configuración de rutas
│   ├── config/         # Configuraciones
│   ├── App.jsx         # Componente principal
│   └── main.jsx        # Entry point
├── public/             # Assets públicos
├── .env.example        # Variables de entorno ejemplo
└── vite.config.js      # Configuración de Vite
```

## 🔧 Configuración

1. Copia el archivo `.env.example` a `.env`
2. Configura las variables de entorno según tu entorno
3. Ajusta la configuración del proxy en `vite.config.js` si es necesario

## 🌐 Variables de Entorno

Ver archivo `.env.example` para todas las variables disponibles.

## 🧪 Testing

```bash
# Pendiente: configurar testing
npm run test
```

## 📦 Build

```bash
npm run build
```

Los archivos optimizados se generarán en el directorio `dist/`

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es privado.

## 👤 Autor

Angella

---

Desarrollado con ❤️ usando React y Vite
