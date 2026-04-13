# Configuración por cliente

Todo lo que cambia por cliente está centralizado en **`src/config/cliente.ts`**.

## Para un nuevo cliente

1. **Edita `src/config/cliente.ts`**
   - `clientName`: nombre del cliente/evento (referencia).
   - `theme.primaryColorHex`: color principal (ej: `#ff5100`).
   - `theme.primaryColorClass`: clase Tailwind para botones (ej: `orange-500`); solo referencia, el color real se usa por hex.
   - `header.imagePath`: ruta de la imagen de cabecera (en `public/` o URL). Ej: `/Ruleta Cliente X.png`.
   - `header.altText`: texto alternativo de la imagen.
   - `copy`: todos los textos (headline, botón GIRAR, mensajes del modal, etc.).
   - `copy.noPrizeLabel`: **debe coincidir** con el `option` del premio “seguí participando” en `prizes`.
   - `prizes`: lista de premios. Cada uno:
     - `option`: nombre que se muestra.
     - `quantity`: número de unidades (omitir en el premio “seguí participando”).
     - `imageKey`: clave del registro en `src/config/imagenes.ts`.
   - `app.appId` y `app.appName`: para builds nativos (Capacitor/Android).

2. **Imágenes de premios**
   - Añade las nuevas imágenes en `src/assets/images/`.
   - Registra cada una en `src/config/imagenes.ts` con una clave (ej: `nuevopremio`).
   - Usa esa clave en `prizes[].imageKey` en `cliente.ts`.

3. **Imagen de cabecera**
   - Pon el archivo en la carpeta `public/` y usa en `header.imagePath` la ruta que empiece por `/` (ej: `/logo-cliente.png`).

4. **Build nativo (Android/Capacitor)**
   - Opción A: actualiza `client-app.json` con el mismo `appId` y `appName` que en `clienteConfig.app` y ejecuta:
     ```bash
     npm run set-client-app
     ```
   - Opción B: pasa los valores por argumentos:
     ```bash
     node scripts/set-client-app.js com.cliente.ruleta "Ruleta Cliente"
     ```
   - Luego: `npm run build`, `npx cap sync android`, y abre el proyecto en Android Studio.

## Estructura de la config

- **`src/config/cliente.ts`**: configuración del cliente actual y tipo `ClienteConfig`.
- **`src/config/imagenes.ts`**: registro de imágenes de premios (clave → import).
- **`client-app.json`**: copia de `appId` y `appName` para el script que actualiza Capacitor y Android (opcional si usas argumentos).

Cambiando solo `cliente.ts` (y añadiendo imágenes si hace falta) la app web ya refleja el nuevo cliente. Para instalarla en el dispositivo con otra identidad, usa `set-client-app` y vuelve a hacer sync/build de Android.
