# 🎨 Tailwind CSS - Guía de Uso

## Instalación ✅ (Ya completada)

Tailwind CSS ya está instalado y configurado. Los siguientes archivos fueron creados:

- `package.json` - Dependencias y scripts
- `tailwind.config.js` - Configuración de Tailwind
- `postcss.config.js` - Configuración de PostCSS
- `css/input.css` - Archivo fuente con directivas de Tailwind
- `css/output.css` - CSS compilado (generado automáticamente)

---

## 📝 Cómo Usar Tailwind

### **Opción 1: Usar clases de Tailwind directamente en el HTML**

Ejemplo en un archivo HTML:

```html
<button class="px-6 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors">
  Enviar
</button>
```

Clases útiles de Tailwind:
- **Espaciado**: `p-4` (padding), `m-2` (margin), `px-6` (padding horizontal)
- **Colores**: `bg-blue-500`, `text-white`, `border-gray-300`
- **Tamaños**: `w-full`, `h-10`, `text-lg`, `text-2xl`
- **Flexbox**: `flex`, `justify-center`, `items-center`, `gap-4`
- **Grid**: `grid`, `grid-cols-2`, `grid-cols-3`
- **Bordes**: `rounded-lg`, `border`, `border-2`
- **Sombras**: `shadow-md`, `shadow-lg`, `hover:shadow-xl`
- **Efectos**: `hover:bg-blue-600`, `transition-colors`, `opacity-50`

---

### **Opción 2: Crear componentes reutilizables en input.css**

Se proporcionan algunos componentes predefinidos. Agrégalos en `css/input.css`:

```html
<!-- Botón primario -->
<button class="btn-primary">Aceptar</button>

<!-- Botón secundario -->
<button class="btn-secondary">Cancelar</button>

<!-- Card -->
<div class="card">
  <h3>Título</h3>
  <p>Contenido...</p>
</div>

<!-- Input -->
<input type="text" class="input-field" placeholder="Escribe aquí...">
```

---

## 🔧 Compilar Tailwind

### **Modo desarrollo** (observa cambios automáticamente)
```bash
cd frontend
npm run watch
```

### **Modo producción** (compilación única)
```bash
cd frontend
npm run build
```

---

## 📂 Estructura de archivos

```
frontend/
├── css/
│   ├── input.css          ← Edita aquí (fuente con directivas de Tailwind)
│   ├── output.css         ← No edites (generado automáticamente)
│   ├── common.css         ← Estilos personalizados compartidos
│   ├── landing.css        ← Estilos de landing
│   ├── auth.css           ← Estilos de autenticación
│   ├── client.css         ← Estilos del cliente
│   └── admin.css          ← Estilos del admin
├── html/
│   ├── landing.html       ← Carga output.css + landing.css
│   ├── auth.html          ← Carga output.css + auth.css
│   ├── client.html        ← Carga output.css + client.css
│   ├── admin.html         ← Carga output.css + admin.css
│   └── index.html         ← Redirecciona a landing
├── js/
│   └── ...
├── node_modules/          ← Paquetes instalados
├── package.json           ← Dependencias
├── tailwind.config.js     ← Configuración de Tailwind
├── postcss.config.js      ← Configuración de PostCSS
└── input.css              ← Archivo fuente de Tailwind
```

---

## 🎯 Próximos pasos

1. **Mantén compilando** en modo watch mientras desarrollas:
   ```bash
   npm run watch
   ```

2. **Comienza a usar clases de Tailwind** en lugar de CSS personalizados

3. **Migra estilos gradualmente** de los archivos CSS antiguos a Tailwind

4. **Agrega componentes** personalizados en `input.css` según necesites

---

## 💡 Tips

- Tailwind genera solo los estilos que uses (tree-shaking automático)
- Los colores se pueden personalizar en `tailwind.config.js`
- Usa `@apply` en `input.css` para crear componentes reutilizables
- La documentación completa está en https://tailwindcss.com/docs

---

## ⚠️ Importante

- **NO edites `css/output.css`** - Se regenera automáticamente
- **Siempre compila después de editar** `css/input.css`
- Los CSS antiguos aún funcionan (puedes migrar gradualmente)

