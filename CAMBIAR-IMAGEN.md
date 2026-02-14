# 📸 GUÍA PARA CAMBIAR LA IMAGEN - scoreBillar

## 🗂️ UBICACIÓN DE LA IMAGEN

### Carpeta donde va la imagen:
```
scorebillar-mejorado/
└── public/
    └── pantallas.jpeg  ← AQUÍ VA TU IMAGEN
```

### Ruta completa:
```
scorebillar-mejorado/public/pantallas.jpeg
```

---

## 📝 CÓMO CAMBIAR LA IMAGEN

### Opción 1: Reemplazar el archivo (MÁS FÁCIL)
1. Ve a la carpeta: `scorebillar-mejorado/public/`
2. Elimina el archivo: `pantallas.jpeg`
3. Copia tu imagen nueva
4. Renómbrala a: `pantallas.jpeg`
5. ¡Listo! No necesitas cambiar código

### Opción 2: Usar otro nombre de archivo
Si tu imagen tiene otro nombre (por ejemplo: `mi-foto.png`):

1. Copia tu imagen a: `scorebillar-mejorado/public/`
2. Abre el archivo: `scorebillar-mejorado/src/App.jsx`
3. Ve a la **línea 270** aproximadamente
4. Busca esta línea:
   ```jsx
   src="/pantallas.jpeg"
   ```
5. Cámbiala por:
   ```jsx
   src="/mi-foto.png"
   ```
   (Usa el nombre de tu archivo)

---

## 🔍 LÍNEA EXACTA EN EL CÓDIGO

### Archivo: `src/App.jsx`
### Línea: **270** (aproximadamente)

```jsx
<img
  src="/pantallas.jpeg"  ← ESTA ES LA LÍNEA A CAMBIAR
  alt="Sistema scoreBillar instalado en mesa de billar con 2 pantallas de 21 pulgadas mostrando marcador digital y VAR"
  className="relative rounded-3xl shadow-2xl w-full transform group-hover:scale-[1.02] transition-transform duration-500"
/>
```

### Para encontrarla rápidamente:
1. Abre `src/App.jsx` en tu editor
2. Presiona `Ctrl + F` (Windows) o `Cmd + F` (Mac)
3. Busca: `pantallas.jpeg`
4. Te llevará directamente a la línea

---

## 🖼️ FORMATOS DE IMAGEN RECOMENDADOS

### Mejor opción:
- **JPEG** o **JPG** (para fotos reales)
- **PNG** (si necesitas fondo transparente)
- **WEBP** (para mejor rendimiento)

### Tamaño recomendado:
- **Ancho**: 1200-1920 píxeles
- **Alto**: 600-1080 píxeles
- **Peso**: Menos de 500 KB (comprímela en https://tinypng.com)

---

## ✅ VERIFICACIÓN

Después de cambiar la imagen:

1. Guarda el archivo
2. Si el servidor está corriendo, recarga la página
3. Deberías ver tu nueva imagen

### Si no se ve la imagen:
1. Verifica que está en la carpeta `public/`
2. Verifica que el nombre coincide exactamente
3. Recarga la página con `Ctrl + F5` (forzar recarga)

---

## 💡 EJEMPLO COMPLETO

### Situación: Tienes una imagen llamada "billar-sistema.jpg"

#### Paso 1: Copiar imagen
```
scorebillar-mejorado/
└── public/
    └── billar-sistema.jpg  ← Copias tu imagen aquí
```

#### Paso 2: Cambiar el código en App.jsx (línea 270)
```jsx
// ANTES:
src="/pantallas.jpeg"

// DESPUÉS:
src="/billar-sistema.jpg"
```

#### Paso 3: Guardar y recargar
¡Listo!

---

## 🎯 UBICACIÓN ALTERNATIVA EN INDEX.HTML

También hay una referencia en `index.html` (línea 91):

```html
<link rel="preload" as="image" href="/pantallas.jpeg" />
```

Si cambias el nombre de la imagen, actualiza también esta línea.

---

## 📱 RESUMEN RÁPIDO

| Qué | Dónde |
|-----|-------|
| **Carpeta de imagen** | `public/` |
| **Nombre actual** | `pantallas.jpeg` |
| **Archivo a editar** | `src/App.jsx` |
| **Línea de código** | ~270 |
| **Buscar en código** | `src="/pantallas.jpeg"` |

---

**¡Es muy fácil! Solo reemplaza el archivo en la carpeta `public/` y ya está! 🎱**
