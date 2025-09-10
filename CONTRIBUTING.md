# 🤝 Guía de Contribución para Vita

¡Gracias por tu interés en contribuir a Vita! Esta guía te ayudará a empezar.

## 🚀 Cómo Contribuir

### 1. **Configuración Inicial**

```bash
# Clona el repositorio
git clone [URL_DEL_REPOSITORIO]
cd vita-app

# Instala dependencias
npm install

# Ejecuta la aplicación
npm run dev
```

### 2. **Flujo de Trabajo**

1. **Crear una rama:**
```bash
git checkout -b feature/nombre-de-tu-feature
```

2. **Hacer cambios:**
   - Modifica el código
   - Prueba tus cambios
   - Asegúrate de que funcione en diferentes dispositivos

3. **Commit:**
```bash
git add .
git commit -m "Descripción clara de lo que hiciste"
```

4. **Push:**
```bash
git push origin feature/nombre-de-tu-feature
```

5. **Crear Pull Request** en GitHub

## 📝 Estándares de Código

### **HTML:**
- Usar indentación de 4 espacios
- Atributos en orden alfabético
- Comentarios descriptivos para secciones complejas

### **CSS:**
- Seguir la paleta de colores oficial de Vita
- Usar variables CSS para colores
- Comentarios para secciones principales
- Responsive design mobile-first

### **JavaScript:**
- Usar const/let en lugar de var
- Nombres de variables descriptivos en español
- Comentarios para funciones complejas
- Manejo de errores apropiado

## 🎨 Guías de Diseño

### **Paleta de Colores:**
```css
/* Usar siempre las variables CSS definidas */
--vita-background: #FFFDF6
--vita-primary: #EF7456
--vita-secondary: #F2A496
--vita-text: #1C2120
```

### **Tipografías:**
- **Texto general:** Lato
- **Títulos:** Glacial Indifference
- **Tamaños:** Responsive y legible

### **Componentes:**
- Botones con gradiente oficial
- Bordes redondeados (12px)
- Sombras sutiles
- Animaciones suaves (0.3s ease)

## 🧪 Testing

Antes de hacer commit, prueba:

- [ ] ✅ Funciona en Chrome
- [ ] ✅ Funciona en Firefox
- [ ] ✅ Responsive en móvil
- [ ] ✅ Responsive en tablet
- [ ] ✅ Responsive en desktop
- [ ] ✅ No hay errores en consola
- [ ] ✅ Todas las funcionalidades funcionan

## 📱 Tipos de Usuario

### **Usuarios Normales:**
- Login/Registro básico
- Selección de condiciones de salud
- Chat con Sisa
- Menú del día
- Historial de pedidos

### **Usuarios Afiliados:**
- Dashboard de gestión
- EcoKit Vita
- Seguimiento de entregas
- Formularios de solicitud

### **Usuarios Premium:**
- Funcionalidades avanzadas
- Plan de pago
- Beneficios exclusivos

## 🐛 Reportar Bugs

### **Antes de reportar:**
1. Verifica que no esté ya reportado
2. Prueba en diferentes navegadores
3. Revisa la consola del navegador

### **Al reportar incluye:**
- Descripción clara del problema
- Pasos para reproducir
- Captura de pantalla
- Información del navegador/dispositivo
- Código relevante (si aplica)

## ✨ Sugerir Nuevas Funcionalidades

### **Ideas bienvenidas:**
- Mejoras de UX/UI
- Nuevas funcionalidades
- Optimizaciones de rendimiento
- Mejoras de accesibilidad

### **Al sugerir incluye:**
- Descripción detallada
- Casos de uso
- Mockups o ejemplos (si tienes)
- Impacto en usuarios existentes

## 📋 Checklist para Pull Requests

- [ ] ✅ Código sigue los estándares
- [ ] ✅ Funciona en todos los navegadores
- [ ] ✅ Responsive design
- [ ] ✅ No hay errores en consola
- [ ] ✅ Documentación actualizada
- [ ] ✅ Commits descriptivos
- [ ] ✅ Tests realizados

## 🎯 Áreas de Contribución

### **Frontend:**
- Mejoras de UI/UX
- Nuevas pantallas
- Optimizaciones de rendimiento
- Accesibilidad

### **Funcionalidades:**
- Nuevas características
- Mejoras de chat con Sisa
- Sistema de notificaciones
- Integración con APIs

### **Documentación:**
- Mejorar README
- Agregar comentarios al código
- Crear guías de usuario
- Documentar APIs

## 💬 Comunicación

- **Issues:** Para bugs y sugerencias
- **Pull Requests:** Para código
- **Discussions:** Para preguntas generales

## 🏆 Reconocimiento

Los contribuidores serán reconocidos en:
- README.md
- Release notes
- Créditos en la aplicación

---

**¡Gracias por hacer Vita mejor! 🥗✨**
