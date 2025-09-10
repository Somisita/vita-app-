# 🥗 Vita - Tu Asistente de Comida Saludable

Una aplicación web progresiva (PWA) que conecta usuarios con comida saludable personalizada según sus necesidades y condiciones de salud.

## 🎯 Características Principales

### 👤 **Usuarios Normales**
- Selección de condiciones de salud (Gastritis, Obesidad, SII, etc.)
- Selección de avatar personalizado
- Chat con Sisa (IA nutricional)
- Menú del día personalizado
- Historial de pedidos

### 🤝 **Usuarios Afiliados**
- Dashboard de gestión de negocio
- EcoKit Vita (productos especializados)
- Seguimiento de entregas en tiempo real
- Formularios de solicitud
- Panel de ganancias

### 👑 **Usuarios Premium**
- Nutricionista virtual 24/7 (Sisa avanzada)
- Seguimiento de salud digestiva
- Platillos premium exclusivos
- Descuentos en aliados
- Avatares exclusivos

## 🎨 Diseño

- **Paleta oficial:** Coral/Melocotón (#EF7456, #F2A496)
- **Tipografías:** Lato (texto) + Glacial Indifference (títulos)
- **Responsive:** Mobile-first design
- **PWA:** Instalable en dispositivos móviles

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm

### Pasos de instalación

1. **Clonar el repositorio:**
```bash
git clone [URL_DEL_REPOSITORIO]
cd vita-app
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Ejecutar la aplicación:**
```bash
npm run dev
```

4. **Abrir en el navegador:**
```
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
vita-app/
├── index.html          # Estructura principal de la aplicación
├── styles.css          # Estilos con paleta oficial de Vita
├── script.js           # Lógica de la aplicación
├── manifest.json       # Configuración PWA
├── sw.js              # Service Worker para funcionalidad offline
├── package.json       # Dependencias y scripts
└── README.md          # Este archivo
```

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos responsive y animaciones
- **JavaScript ES6+** - Lógica de la aplicación
- **PWA** - Progressive Web App
- **Service Worker** - Funcionalidad offline

## 👥 Colaboración

### Para desarrolladores que quieran contribuir:

1. **Fork del repositorio**
2. **Crear una rama para tu feature:**
```bash
git checkout -b feature/nueva-funcionalidad
```

3. **Hacer cambios y commit:**
```bash
git add .
git commit -m "Agregar nueva funcionalidad"
```

4. **Push a tu fork:**
```bash
git push origin feature/nueva-funcionalidad
```

5. **Crear Pull Request** en GitHub

### Guías de desarrollo:

- **Estilo de código:** Seguir las convenciones existentes
- **Commits:** Usar mensajes descriptivos en español
- **Testing:** Probar en diferentes dispositivos y navegadores
- **Documentación:** Actualizar README si es necesario

## 🎨 Paleta de Colores Oficial

```css
:root {
    --vita-background: #FFFDF6;    /* Fondo base */
    --vita-primary: #EF7456;       /* Color principal */
    --vita-secondary: #F2A496;     /* Acentos secundarios */
    --vita-text: #1C2120;          /* Texto principal */
    --vita-button-start: #DF6243;  /* Gradiente botones inicio */
    --vita-button-end: #DB3B3B;    /* Gradiente botones fin */
    --vita-title-start: #F2A496;   /* Gradiente títulos inicio */
    --vita-title-end: #F85F38;     /* Gradiente títulos fin */
}
```

## 📱 Funcionalidades por Implementar

- [ ] Integración con API real de nutrición
- [ ] Sistema de pagos real
- [ ] Notificaciones push
- [ ] Geolocalización para entregas
- [ ] Chat en tiempo real
- [ ] Panel de administración
- [ ] Tests automatizados

## 🐛 Reportar Bugs

Si encuentras algún problema:

1. Verifica que no esté ya reportado en [Issues](../../issues)
2. Crea un nuevo issue con:
   - Descripción del problema
   - Pasos para reproducir
   - Captura de pantalla (si aplica)
   - Información del navegador/dispositivo

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

Desarrollado para el curso de [Tu Nombre/Institución]

## 🤝 Contribuidores

- [Tu Nombre] - Desarrollo inicial
- [Contribuidor 2] - [Descripción de contribución]
- [Contribuidor 3] - [Descripción de contribución]

---

**¡Gracias por contribuir a Vita! 🥗✨**
