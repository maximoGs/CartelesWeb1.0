# 📐 Arquitectura Óptica de Vidriera, Proporción Áurea y Estrategia Comercial — AUREA VITRINA™ v2.0

> **Tratado Técnico y de Producto Publicitario Universal para Pantallas HDMI en Punto de Venta**  
> **Implementación Inaugural:** **Paisana Bebidas** → [`https://paisanabebidastiendaweb.pages.dev/`](https://paisanabebidastiendaweb.pages.dev/)

---

## 1. Psicofísica de una Vidriera Comercial (La Regla de los 1.6 Segundos a 6 Metros)

Un peatón caminando frente a la vidriera de un local comercial avanza a ~1.3 metros por segundo. Dispone de apenas **1.6 segundos** de visión periférica para decidir si detiene el paso o sigue de largo.
Por esa razón física:
- Los textos pequeños, menús web, tarjetas encajonadas y contadores técnicos **fracasan en vidriera** (generan carga cognitiva y parecen una página administrativa olvidada abierta).
- **AUREA VITRINA™ v2.0** opera bajo **leyes de cartelismo cinematográfico de lujo + hipnosis geométrica**:

```mermaid
flowchart LR
    P["Peatón a 6m en Vereda"] -->|"0.4s Impacto Lumínico"| S["Escena 16:9 Full-Bleed + Titular de 8rem"]
    S -->|"Conducción Ocular por Espiral φ"| Q["Monolito QR de 360px (Contraste Marfil)"]
    A["Música Áurea 432/216Hz + Susurro Suave"] -->|"Retención en Local / Vidriera"| Q
    Q -->|"Escaneo Instantáneo"| T["https://paisanabebidastiendaweb.pages.dev/"]
```

---

## 2. El Sistema Matemático Áureo ($\varphi = 1.61803398875$) sin "Ruido Matemático"

La proporción áurea no debe explicarse con etiquetas técnicas en pantalla: **debe sentirse inconscientemente en la composición espacial, temporal y sonora**:

1. **División Áurea del Lienzo (`61.8034fr : 38.1966fr`):**
   - El `61.8%` izquierdo alberga la narrativa escultórica sobre sombra aterciopelada direccional, dejando el corazón central de la fotografía `16:9` completamente iluminado.
   - El `38.2%` derecho ancla de forma perpetua el **Monolito Óptico QR**.
2. **Convergencia Espiral al Centro del QR (`PhiQrConvergentCanvas`):**
   - En cada fotograma, el motor mide las coordenadas exactas `(qrX, qrY)` de la placa QR y traza la espiral logarítmica $r(\theta) = a \cdot e^{\frac{2\ln\varphi}{\pi}\theta}$ naciendo en el centro mismo del código QR, acompañada de 3 ondas acústicas doradas concéntricas y **89 partículas ($F_{11}$)** de luz ascendente.
3. **Estructura Temporal Fibonacci (`89 segundos` = $F_{11}$):**
   - `08s` Apertura + `18s` Combos para Previas + `18s` Vinos Únicos + `18s` Café de Especialidad *(cruzando el punto clímax áureo $\Phi = 55\text{ s}$)* + `19s` Canal Bodega Amiga + `08s` Convergencia Final = **`89.0s`** con reinicio perpetuo automático.
4. **Síntesis Musical No Fatigante (`PhiHarmonicSynth`):**
   - Acordes respiratorios cada `5s` y `8s` ($F_5, F_6$), arpegios seleccionados por rotación irracional ($n \cdot \varphi \bmod 1$), *delay* estéreo en relación áurea (`377 ms` izquierda / `610 ms` derecha $\approx 1.618$) y reverberación de sala cálida de `2.618 s` ($\varphi^2$).
   - Cuando ingresa la voz suave diciendo *“Aprovecha nuestra recomendación única...”*, el *sidechain ducker* atenúa suavemente la música en `0.382 s` y la restaura en `0.987 s`.

---

## 3. Ingeniería de Sanitización para Cloudflare Pages

Para que este producto pueda desplegarse masivamente para decenas de clientes (*merchants*) sobre Cloudflare Pages con **costo operativo \$0**, seguridad empresarial y carga instantánea:

| Criterio de Auditoría Cloudflare | Implementación en AUREA VITRINA™ v2.0 |
| :--- | :--- |
| **Aislamiento de Archivos Internos** | Archivo [`.cfignore`](.cfignore) en raíz excluye `.md`, `.py` y `.xlsx` del bundle público CDN. |
| **Nombres de Activos Seguros en Linux CDN** | 100% ASCII minúsculas `kebab-case` (`apertura-paisana.jpg`, `01-combos.mp3`), cero espacios ni tildes. |
| **Prevención Total de XSS / Inyección** | Cero `innerHTML` en `app.js`, validación de protocolo URL en `?qr=` y cabecera `script-src 'self'` sin `'unsafe-inline'`. |
| **Ahorro de Ancho de Banda y Latencia** | Activos en `/assets/*` servidos con `Cache-Control: public, max-age=31536000, immutable`; tras los primeros 89 segundos, el televisor opera 100% desde memoria RAM local consumiendo **0 bytes de internet** durante el resto del día. |
| **Continuidad Eléctrica / Pantalla 24/7** | `Permissions-Policy: screen-wake-lock=(self)` + `navigator.wakeLock` reconectado automáticamente + doble buffer de imágenes precargadas. |

---

## 4. Modelo Comercial B2B: El Nuevo Producto Publicitario de Acceso Universal

Con esta plantilla sanitizada, podés comercializar un **servicio llave en mano de Vidriera Digital Autónoma** para vinotecas, cafeterías de especialidad, restaurantes, bodegas, barberías, inmobiliarias, gimnasios y clínicas:

1. **Cero Hardware Propietario para el Cliente:** El comerciante utiliza la misma PC de mostrador que ya posee y un cable HDMI hacia cualquier TV en su vidriera o salón.
2. **Cero Suscripciones SaaS de Terceros:** Desplegado en subdominios o dominios propios sobre Cloudflare Pages a costo fijo `\$0`.
3. **Actualización Remota Instantánea:** Cuando el comerciante quiere destacar nuevos precios o combos de fin de semana, basta con actualizar 3 líneas en `data/campaign.js` y hacer `git push`; en la siguiente recarga, la vidriera refleja las ofertas nuevas sin renderizar videos pesados ni llevar pendrives al local.
4. **Red de Referencia Cruzada (*Canal Bodega Amiga*):** Tal como **Paisana Bebidas** impulsa visitas maridadas a **Martino Wines**, múltiples comercios complementarios pueden exhibirse mutuamente agregando `?qr=https://tienda.pages.dev/?utm_source=aliado` para medir conversiones reales escaneadas en cada vidriera.
