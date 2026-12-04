# ✨ AUREA VITRINA™ v2.0 — Vidriera Digital Autónoma por HDMI (Cloudflare Static Edge)

> **Cliente Inaugural:** **Paisana Bebidas** (Mendoza, Argentina)  
> **Destino QR Permanente:** [`https://paisanabebidastiendaweb.pages.dev/`](https://paisanabebidastiendaweb.pages.dev/)

**AUREA VITRINA™** es el nuevo producto publicitario web estático de **cero interacción (`0-UI`)** diseñado específicamente para que un comerciante (*merchant*) conecte su ordenador por **cable HDMI a una pantalla en su vidriera** y proyecte una instalación cinematográfica 24/7 de alto impacto visual a distancia (3 a 10 metros), con música generativa en proporciones áureas ($\varphi = 1.618$), locución suave (*“Aprovecha nuestra recomendación única...”*), código QR gigante ininterrumpido y reinicio perpetuo cada **89 segundos** ($F_{11}$).

---

## 🖥️ Protocolo Operativo en Vidriera (PC + HDMI)

1. Conectar la pantalla/TV de vidriera por HDMI al ordenador del local y arrastrar la ventana del navegador a dicha pantalla.
2. Abrir la URL desplegada en Cloudflare Pages (o `https://tu-proyecto.pages.dev/?kiosk=1`).
3. **Atajos invisibles de operador (cero botones en pantalla):**
   - **Doble clic** en cualquier punto o tecla **`F`**: Activa **Pantalla Completa nativa** sin bordes del navegador (y habilita simultáneamente el audio 24/7 y el bloqueo anti-apagado `WakeLock`).
   - **Modo Automático al Encender PC (Opcional Chrome Kiosco):**
     ```bash
     chrome --kiosk --autoplay-policy=no-user-gesture-required "https://tu-proyecto.pages.dev/?kiosk=1"
     ```
4. **Parámetros URL soportados:**
   - `?kiosk=1` — Bloquea puntero e interacciones (modo vidriera pura).
   - `?silent=1` — Desactiva síntesis sonora y voz cuando el local usa música externa.
   - `?qr=https://...` — Sobrescribe dinámicamente el destino QR (ideal para medir atribución UTM por sucursal o pantalla aliada, validado contra esquemas maliciosos).

---

## 🛡️ Sanitización Estricta para Cloudflare Pages

El repositorio se encuentra **100% depurado y endurecido** para despliegue directo en Cloudflare Pages:
- **Cero archivos internos expuestos:** [`.cfignore`](.cfignore) impide que la bitácora y manuales `.md` o archivos de trabajo se publiquen en el CDN público.
- **Nombres de archivo estrictos (`kebab-case` ASCII):** Cero espacios, tildes o caracteres especiales en rutas (`assets/scenes/*.jpg`, `assets/audio/*.mp3`, `assets/logo-paisana.jpg`, `assets/qr-paisana.svg`), garantizando compatibilidad absoluta en servidores Linux Edge case-sensitive.
- **CSP Grado A+ sin `unsafe-inline` en scripts:** Configurado en [`_headers`](_headers) con `script-src 'self'`, `object-src 'none'` y construcción DOM segura (`createElementNS` / `textContent`, cero `innerHTML` en [`app.js`](app.js)).

---

## 🧬 Adaptación a un Nuevo Comercio en 5 Minutos

Editar únicamente [`data/campaign.js`](data/campaign.js): cambiar `brand` (`name`, `logo`, `qrUrl`), las 5 escenas `16:9` en `assets/scenes/` y los textos/ofertas de `acts`. El motor genera automáticamente el nuevo QR vectorial si cambia el dominio y usa síntesis de voz suave de respaldo si aún no se graban `.mp3` propios.

---

## 📚 Documentación Interna del Proyecto
- 📜 [**BITACORA_PROYECTO.md**](BITACORA_PROYECTO.md) — Bitácora técnica, auditoría de eliminación de ruido visual y sanitización Cloudflare (`v2.0`).
- 📐 [**DOCUMENTACION_ARQUITECTURA_Y_MARKETING.md**](DOCUMENTACION_ARQUITECTURA_Y_MARKETING.md) — Fundamentos matemáticos ($\varphi$), psicoacústica, diseño óptico de vidriera a 10 metros y modelo comercial B2B.
