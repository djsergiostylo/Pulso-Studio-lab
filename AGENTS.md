# Instrucciones para IA y editores de código

Pulso Studio es una groovebox web para móvil (Web Audio, sin librerías). Interfaz en español.
Archivos: `index.html`, `app.js` (toda la lógica), `ritmos.js` (datos de los ritmos de fábrica; el formato está explicado al principio), `styles.css`, `sw.js` (uso sin conexión; no hace falta tocarlo al subir de versión), `tools/` (scripts), `manual*` (manual con capturas), `versions/` (copias antiguas).

## Cómo trabajar
- El usuario trabaja casi siempre desde el móvil y no es programador experto: respuestas cortas, cambios pequeños, una tarea por versión.
- Lee solo la parte del código que vayas a tocar (busca los comentarios `/* ---------- ... ---------- */`). No hace falta leer `app.js` entero.
- Prueba a 390 y 360 px de ancho, sin errores en consola, y sin letras desbordadas en la fila de transporte.
- Para probar en local: `python -m http.server` en la carpeta del proyecto. El navegador cachea `app.js?v=X.Y`: recarga con fetch `cache:'reload'` o cambia la versión.

## Plan
Antes de empezar una versión, lee [PLAN.md](PLAN.md): orden, criterios y control de calidad. Al terminarla, actualiza allí el estado, la línea "Ahora" y el registro.

## Versiones
Sigue la sección *Versionado* de [README.md](README.md). Siempre con `tools/bump-version.py`; nunca edites la versión a mano. Sube con `git push <remoto> main --tags` al repositorio Pulso-Studio-lab. No uses `push --force` y no toques el repositorio antiguo `pulso-studio`.

## Guardado (no romper)
- `localStorage` clave `pulsostudio1`, proyectos `.json` y códigos `PS1:`. Si cambias datos, añade migración en `fixP` / `fixSong`.
- Un ajuste nuevo va en **`SAVE`** si es del dispositivo (se recuerda en el móvil) o en **`PROJ`** si es del proyecto (viaja en el `.json`). Elegir mal cambia lo que se guarda o se exporta.

## Windows y codificación
- Escribe los archivos en **UTF-8 sin BOM** y sin pasar por `Set-Content` de PowerShell, que rompe los acentos. Los avisos "LF will be replaced by CRLF" de git son normales.

## Decisiones del usuario que se respetan
- Navegación por módulos (v3.0): Groove (vistas Todo, Pista, Pads y Directo), Synth, Mixer, FX (Efectos y Ecualizador), Master y Menú (Ritmos, Canción, Proyecto, Ajustes; hasta la v4.7 Ajustes se llamaba Aspecto). El panel fijo "Sonido" (Macro, Canal y EQ) acompaña a Groove, Synth y, desde la v4.6, al Mixer: tocar el nombre de un canal lo abre allí. El ecualizador es un solo bloque (`#eqBox`) que `syncDock` mueve entre FX y el panel; no lo dupliques. Desde la v4.7 los ajustes del master (tono, dinámica, limitador) están solo en Master, no en FX. Cada canal conserva su color en Canal, Mixer y EQ.
- Desde la v4.8, Canción empieza por el arreglo (bloques de 8 compases) y todo lo de exportar está solo en Proyecto; Master tiene un botón que lleva allí.
- Desde la v4.9, en horizontal y en ordenador los módulos van en una barra a la izquierda (nunca abajo: tapaba). FX, EQ, Master y Menú se reparten en `.colm` (parte principal) y `.cols` (lado); en vertical esos dos bloques no existen (`display:contents`) y el orden sale de `order`. En ordenador FX enseña los siete efectos a la vez, sin selector.
- Desde la v4.10, Menú tiene **Ritmos** (8 temas y 16 loops). Al cargar uno, `rtKeep` guarda antes en Proyecto lo que el usuario haya cambiado: no lo quites. Un ritmo nuevo va en `ritmos.js` y se mide al exportar: pico −1 dBFS, −8 a −12 LUFS según estilo, el drop más alto que la intro y el break.
- Desde la v4.11, en vertical el panel Sonido es un cajón que se distingue de lo principal en los dos diseños (borde y tinte con `--on`, esquinas redondeadas). Se arrastra desde la barrita (20 px y 8 invisibles) y desde la fila de botones; hasta el fondo se cierra.
- Diseño de fábrica desde la v4.1: **Obsidiana**, híbrido de DAW móvil y hardware (letra JetBrains Mono, knobs, faders con ranura, medidores de LED verdes, espectro violeta, ámbar en Directo). Los knobs son los mismos `<input type=range>` con clase `kn`: no los sustituyas por otro elemento.
- Dos diseños desde la v4.3, a elegir en Ajustes: **Obsidiana** y **Clásico** (el aspecto de la v4.0); clave `ui` en `SAVE`, atributo `data-ui` en `<html>`. El CSS que sea solo de Obsidiana va con `:where([data-ui="obs"])` delante (no suma especificidad); en `app.js` se distingue con `OBS()`. Los colores de canal van en el HTML como `var(--h0)`…`var(--h9)`; `CHC` solo para dibujar en canvas. **Cada cambio visual se prueba en los dos.** El Clásico no se rediseña sin pedirlo.
- En Ajustes se eligen por separado las **Luces** (Obsidiana, Stylo, Acid, Hielo, Rojo 909; `data-skin`) y el **Fondo** del chasis (Obsidiana, Negro, Grafito, Azul noche, Gris acero, Plata; `data-bg`, clave `bg` en `SAVE`). Son solo variables de color en `styles.css`. La pantalla y las ranuras siguen oscuras en todos los fondos. No se añaden más sin pedirlo.
- Orden desde la v4.4 (Fase 6 de PLAN.md): arriba van solo la pantallita, el transporte y los patrones. Azar, Borrar, copiar, largo, Swing, Humanizar y los botones de vista están en el panel **Herramientas** (`#toolS`), no junto a Play. Cada control va en un solo sitio.
- Al reproducir solo se anima el cursor del secuenciador (luces extra apagadas por defecto), para gastar poco.
- Botones y letras deben leerse bien en todas las carátulas (contraste mínimo 4,5:1).
- Si cambias la interfaz, rehaz las capturas de `manual/img/` (script `tools/capturas-manual.js`) y actualiza `MANUAL.md`.
