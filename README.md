# 📚 Recursos Interactivos – Estrategia

Este repositorio contiene los **scripts, archivos HTML y hojas de estilo** necesarios para implementar recursos interactivos en los libros digitales de *Estrategia*, exportados desde InDesign mediante **in5**.

---

## 🚀 Propósito

Facilitar la integración de elementos interactivos como:

* Iframes
* Reproductores de audio
* Reproductores de video

Todo de forma **estandarizada, reutilizable y personalizable**.

---

## ⚙️ Implementación

Los archivos generadores y hojas de estilo deben incluirse **durante la exportación del libro con in5**.

### 📦 Archivos necesarios

Asegúrate de incorporar los siguientes recursos:

```
iframe/iframeStyleSheet
Audio player/AudioPlayerGenerator
Video player/VideoPlayerGenerator
```

> ⚠️ Estos archivos son esenciales para el funcionamiento correcto de los recursos interactivos.

---

## 🧩 Uso de plantillas en InDesign

Para agregar elementos interactivos dentro del libro:

### Paso a paso:

1. En InDesign, ir a:
   **Objeto → Insertar HTML**
2. Copiar y pegar **exactamente** el código de la plantilla correspondiente
3. Personalizar según sea necesario:

   * Nombre de archivos
   * Rutas
   * Tema visual (en reproductores)

---

### 📄 Plantillas disponibles

```
iframe/iframeTemplate
Audio player/AudioTemplate
Video player/VideoTemplate
```

---

## 🎨 Temas disponibles

Los reproductores permiten aplicar distintos estilos visuales:

* 🔴 Rojo
* 🟣 Morado
* 🟠 Naranja
* 🔵 Azul

---

## ✅ Buenas prácticas

* Mantener la estructura de carpetas sin modificaciones
* Verificar que las rutas y nombres de archivos sean correctos
* No alterar la estructura base del código de las plantillas
* Probar los recursos antes de la exportación final

---

## 💡 Recomendación

Se recomienda trabajar con copias de prueba antes de integrar los recursos en versiones finales del libro, para asegurar compatibilidad y correcto funcionamiento.

---

## 📌 Notas

Este repositorio está diseñado para ser utilizado como base común en la creación de libros digitales interactivos dentro del equipo de *Estrategia*.

---

Con estos recursos podrás implementar elementos interactivos de forma rápida, consistente y profesional.
