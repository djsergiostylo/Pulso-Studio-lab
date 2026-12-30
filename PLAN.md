# Plan de Pulso Studio: de v3.3 a v4.0

Documento vivo: qué se va a hacer, en qué orden, cómo se sabe que está bien y en qué punto vamos.
Lo ya publicado se detalla en [CHANGELOG.md](CHANGELOG.md).

**Ahora:** v4.11 en la rama de trabajo, sin publicar (tampoco la v4.9 ni la v4.10). **Siguiente:** que el usuario escuche los ritmos, publicar y probar en un móvil real.

## Objetivo

Que alguien que trabaja a diario con Ableton, Push o FL Studio se quede impresionado:

1. **Al darle a Play**, suena con pegada y con carácter propio.
2. **A los 30 segundos**, ya está tocando sin leer instrucciones.
3. **A los 5 minutos**, el patrón evoluciona y no parece un bucle.
4. **En directo**, responde al dedo, no se corta y no pierde nada.

## Para quién y para qué

Recogido de lo hablado con el usuario. Si algo no es correcto, se corrige aquí primero.

- **Estilo:** techno contundente, duro y rápido. También más lento, y con salida hacia house.
- **Uso:** tocar en directo y guardar samples propios.
- **Pantallas:** móvil primero, en vertical y en horizontal. En ordenador, bien colocado y dimensionado.
- **Sonido:** más calidad, más instrumentos y más sintetizadores. Los proyectos guardados pueden sonar distinto, pero deben abrirse sin perder datos.

## Punto de partida (v3.3)

| Qué | Valor | Cómo se obtuvo |
|---|---|---|
| Nivel del patrón inicial | −19,3 LUFS, pico −5,5 dBFS | Dato "Último WAV" al exportar |
| Tamaño de un paso | 17 × 41 px | Pantalla de 390 px de ancho |
| Letra más pequeña | 7 a 8 px | Módulos Mixer, FX, Master y Menú |
| Patrones | 4 (A a D) | |
| Notas por paso | 1 por pista | |
| Samples propios | Solo en las 6 baterías, 8 s máximo | |
| Ordenador | Columna de 760 px centrada | Pantalla de 1440 px |

## Hoja de ruta

Estados: ⬜ pendiente · 🔨 en curso · 👂 falta que el usuario lo escuche o lo pruebe · ✅ terminado

### Fase 1 · Sonido

| Estado | Versión | Qué se hace | Terminado cuando |
|---|---|---|---|
| ✅ | 3.4 | **Bombo y pegada.** Bombos duro, rumble, distorsionado y house. Más nivel con saturación, compresión y limitador | El patrón inicial exporta entre −9 y −10 LUFS, con pico máximo de −1 dBFS, y el bombo no pierde pegada en la comparación |
| 👂 | 3.5 | **Baterías.** Hats, clap, caja y percusión nuevos, con variación entre golpes | 16 hats seguidos no suenan a copia, y cada voz se distingue en la mezcla |
| 👂 | 3.6 | **Acid y bajo.** Filtro estilo 303, distorsión propia, bajo rumble | La resonancia alta canta sin saltos de volumen, y slide y acento se notan |
| 👂 | 3.7 | **Sintetizadores.** FM, supersaw, órgano, piano house, pads y ruido, a elegir en Stab y Lead | Cada motor tiene sus controles y se guarda en el proyecto |
| 👂 | 3.8 | **Biblioteca.** Unos 100 sonidos por estilo e instrumento, escucha previa y favoritos. Kits de techno duro, acid, lento y house | Se encuentra y se cambia un sonido sin parar la música |

### Fase 2 · Samples propios

| Estado | Versión | Qué se hace | Terminado cuando |
|---|---|---|---|
| 👂 | 3.9 | **Biblioteca propia.** Lista con nombres, disponible en cualquier proyecto | Un sample cargado una vez se usa en otro proyecto |
| 👂 | 3.10 | **Grabar y editar.** Micro o la propia app; recortar, invertir, afinar y bucle | Se graba, se recorta y se coloca en una pista sin salir de la app |
| 👂 | 3.11 | **Copia de seguridad.** Proyecto y samples en un solo archivo | El archivo se abre en otro móvil y suena igual |

### Fase 3 · Pantalla

| Estado | Versión | Qué se hace | Terminado cuando |
|---|---|---|---|
| 👂 | 3.12 | **Móvil vertical.** Vista de pista con 2 filas de 8 pasos grandes, iconos propios, menos adornos, ayuda en "?" | Pasos de unos 40 px o más en la vista de pista a 360 px, y ninguna letra menor de 10 px |
| 👂 | 3.13 | **Móvil horizontal.** Secuenciador a lo ancho y controles a un lado | Groove se usa entero sin scroll en 844 × 390 |
| 👂 | 3.14 | **Ordenador.** Secuenciador, sonido y mixer a la vez, con atajos de teclado | Aprovecha el ancho a 1280 y 1440 px sin cambiar de módulo para lo básico |

### Fase 4 · Directo

| Estado | Versión | Qué se hace | Terminado cuando |
|---|---|---|---|
| 👂 | 3.15 | **16 patrones**, con cambio a compás | Los proyectos de 4 patrones se abren igual, y el cambio entra a tiempo |
| 👂 | 3.16 | **Movimiento por paso.** Mantener un paso y girar un control solo para él. Grabar movimientos | El movimiento se ve en el paso, se borra fácil y sale igual en el WAV |
| 👂 | 3.17 | **Efectos de directo.** Repetición, corte, filtro y eco mientras se mantiene el dedo | Al soltar vuelve al sonido normal, a tiempo y sin clics |
| 👂 | 4.0 | **Listo para tocar.** Sin internet, MIDI donde el navegador lo permita y pistas separadas en WAV | Se abre en modo avión, y las pistas exportadas quedan alineadas |

### Fase 5 · Aspecto Obsidiana

| Estado | Versión | Qué se hace | Terminado cuando |
|---|---|---|---|
| 👂 | 4.1 | **Rediseño visual.** Paleta obsidiana, letra monoespaciada, knobs, faders, medidores, osciloscopio y espectro, sin cambiar funciones | Todo sigue funcionando igual, sin textos cortados y con contraste de 4,5:1 |
| 👂 | 4.2 | **Pad XY** en Directo: filtro y eco con un dedo | Al soltar vuelve al sonido normal, sin clics |
| 👂 | 4.3 | **Dos diseños** a elegir en Aspecto: Obsidiana y Clásico (el de la v4.0) | El Clásico se ve igual que la v4.0, el cambio no corta el sonido y no toca el proyecto |

### Fase 6 · Orden y comodidad

Se reparte mejor el espacio y cada control va en un solo sitio. Vale para los dos diseños. Los seis módulos no cambian.

| Estado | Versión | Qué se hace | Terminado cuando |
|---|---|---|---|
| 👂 | 4.4 | **Cabecera compacta y Herramientas.** Pantallita y transporte más bajos, botones grandes, y Azar, Borrar, copiar, largo, swing, humanizar y vista en un panel | La rejilla gana altura, nada peligroso queda junto a Play y no se pierde ninguna función |
| 👂 | 4.5 | **Groove a pantalla completa.** Pads, Pista y Directo sin huecos, y botones M/S más grandes | M y S cómodos con el dedo a 360 px, y Directo entero sin desplazar |
| 👂 | 4.6 | **Mixer y canal unidos.** Tocar un canal en el Mixer abre su sonido, su EQ y sus envíos | Se llega al sonido y al EQ de un canal con un toque |
| 👂 | 4.7 | **FX y Master ordenados.** FX sin controles del Master; Master en medidores, tono, dinámica y limitador | Cada ajuste del Master está en un solo sitio |
| 👂 | 4.8 | **Canción, Proyecto y Ajustes.** El arreglo primero y todas las exportaciones juntas en Proyecto | El arreglo se ve al entrar, y Exportar se encuentra sin desplazar Master |
| 👂 | 4.9 | **Tumbado y ordenador.** Mixer entero en horizontal y barra que no tapa en ordenador | Sin columnas vacías ni contenido tapado en 844 × 390 y 1440 × 900 |
| 👂 | 4.11 | **Panel Sonido fácil de agarrar y de distinguir.** Aspecto de cajón aparte, barrita de 20 px con zona invisible, arrastrar también desde la fila de botones y cerrar arrastrando. Pedido por el usuario | Se sube, se baja y se cierra a la primera, sin pulsar botones por error ni tapar pasos |

### Fase 7 · Ritmos de fábrica

Que quien entra por primera vez oiga en segundos lo que se puede hacer. Pedido por el usuario el 2026-12-30.

| Estado | Versión | Qué se hace | Terminado cuando |
|---|---|---|---|
| 👂 | 4.10 | **Ritmos.** 8 temas de 32 compases y 16 loops de techno, acid, house y otros estilos, en Menú → Ritmos | Los 24 suenan sin errores, con pico de −1 dBFS y nivel de su estilo; el drop supera a la intro y al break; cargar uno nunca borra lo del usuario |

Si una versión resulta demasiado grande, se divide y se actualiza esta tabla. Una versión sigue siendo un solo cambio.

## Control de calidad de cada versión

**Sonido**
- [ ] Audio de antes y después igualado en volumen: más fuerte no cuenta como mejor.
- [ ] LUFS y pico medidos y anotados en el registro.
- [ ] Sin clics, cortes ni distorsión no buscada. Lo que suena en vivo coincide con el WAV.
- [ ] Escuchado por el usuario en altavoz de móvil y en auriculares. La IA mide, pero no juzga de oído.

**Pantalla**
- [ ] Probado a 390 y 360 px, y desde la v3.13 también en horizontal y en ordenador.
- [ ] Sin errores en consola ni letras desbordadas. Contraste mínimo de 4,5:1 en todas las luces y fondos.

**Datos y rendimiento**
- [ ] Se abren un proyecto guardado, un `.json` y un código `PS1:` anteriores.
- [ ] Los datos nuevos tienen migración en `fixP` / `fixSong` y están en `SAVE` o `PROJ`, según corresponda.
- [ ] Sin cortes en un móvil real con todas las pistas sonando.

**Cierre**
- [ ] Pasos de la sección *Versionado* de [README.md](README.md).
- [ ] Manual y capturas rehechos si cambia la interfaz.
- [ ] Estado de la tabla, línea "Ahora" y registro de este documento actualizados.

## Lo que no cambia

- Diseño STYLO, color de cada canal y los 6 módulos: Groove, Synth, Mixer, FX, Master y Menú.
- Sin librerías externas.
- Sin perder proyectos: se puede cambiar cómo suenan, nunca borrar o dejar de abrir sus datos.

## Riesgos

| Riesgo | Qué se hace |
|---|---|
| Más calidad gasta más batería o provoca cortes | Preparar los sonidos por adelantado, como ya hacen las baterías, y probar en móvil real |
| Más nivel aplasta la mezcla | Comparar a igual volumen y dejar margen al bombo |
| Los samples llenan la memoria del móvil | Mostrar el espacio usado y ofrecer copia de seguridad |
| El navegador borra datos guardados | Pedir almacenamiento persistente y recordar la copia |
| MIDI no disponible en algunos navegadores | Es un extra: todo debe funcionar sin él |

## Decisiones

| Fecha | Decisión |
|---|---|
| 2026-12-30 | Se empieza por el sonido, después samples, pantalla y directo |

## Registro de avances

Una línea por versión publicada, la más reciente arriba.

| Fecha | Versión | Resultado y medidas | Opinión del usuario |
|---|---|---|---|
| 2026-12-30 | 4.11 | Panel Sonido como cajón aparte. Se agarra desde unos 75 px de alto en vez de 14. Probado con toques simulados a 390×844, 360×740 y 360×640 en los dos diseños: sube, baja y cierra, y un arrastre no pulsa botones. Falta un móvil real | |
| 2026-12-30 | 4.10 | 24 ritmos medidos: pico −1,0 dBFS y entre −8,0 y −12,2 LUFS según estilo. En los 8 temas el drop supera a la intro y al break. Gastan como mucho el doble que el patrón inicial. Lo del usuario se guarda antes de cargar. Falta oírlos y probarlos en un móvil real | |
| 2026-12-30 | 4.9 | Horizontal y ordenador en dos columnas. Ningún control tapado a 667, 844, 1280 y 1440 px en los dos diseños (la v4.8 tapaba 98 a 1280 × 720). En vertical, comparado con la v4.8, no cambia | |
| 2026-12-30 | 4.8 | Canción, Proyecto y Ajustes ordenados. Probado en los dos diseños a 360, 390, 667, 844, 1280 y 1440 px, sin errores; WAV de patrón, cadena y canción con la duración correcta | |
| 2026-12-30 | 4.7 | Los 12 ajustes del master salen una sola vez entre FX y Master. 9 asignaciones MIDI de la v4.6 comprobadas | |
| 2026-12-30 | 4.6 | Un toque en el nombre abre sonido y envíos; otro en EQ, su curva. El canal y el panel se ven a la vez a 390×844, 360×740 y 360×640 | |
| 2026-12-30 | 4.5 | Pads de 68×86 a 115×108 px a 390 px. Directo entero sin desplazar a 390×844 y 360×740. M y S de 26×32 px a 390 y 26×24 a 360 | |
| 2026-12-30 | 4.4 | En Groove la cabecera baja de 236 a unos 200 px a 390 px de ancho. Panel probado en cuatro tamaños y en los dos diseños | |
| 2026-12-30 | 4.3 | Clásico comparado con la v4.0 en 12 vistas y 4 tamaños. Seis cambios de diseño con la música sonando, sin silencios | |
| 2026-12-30 | 4.2 | Seis gestos medidos: al soltar vuelve a la señal original, sin saltos añadidos | |
| 2026-12-30 | 4.1 | Knobs probados con táctil: arrastre, doble toque, deshacer y MIDI. Contraste correcto en 30 combinaciones | |
| 2026-12-30 | 4.0 | Abre y suena sin red; 7 pistas exportadas del mismo largo; MIDI probado con un teclado simulado | |
| 2026-12-30 | 3.17 | 10 efectos de directo. En reposo y 60 ms después de soltar, la señal es idéntica a la original | |
| 2026-12-30 | 3.16 | Un paso con volumen 0 queda en silencio en el WAV; el movimiento grabado se copia, se deshace y se borra | |
| 2026-12-30 | 3.15 | 16 patrones. El cambio entra en el paso 1. Proyectos de v3.3 abiertos sin cambios | |
| 2026-12-30 | 3.14 | Incluye v3.13. Groove entero sin scroll en 844 × 390; en ordenador, secuenciador, mixer y sonido a la vez | |
| 2026-12-30 | 3.12 | Vista Pista con pasos de 41 px de ancho a 360 px. Letra mínima de 10 px. Sin desbordes a 390 y 360 | |
| 2026-12-30 | 3.11 | Archivo .pulso. En un navegador limpio el proyecto suena igual al exportarlo | |
| 2026-12-30 | 3.10 | Micro, remuestreo con bucle exacto (1,8182 s a 132 BPM) y editor. Falta el micro de un móvil real | |
| 2026-12-30 | 3.9 | Biblioteca propia para los 10 canales y las pistas. Migración desde versiones anteriores comprobada | |
| 2026-12-30 | 3.8 | 109 sonidos y 15 kits. Los 109 suenan en la prueba automática | |
| 2026-12-30 | 3.7 | 6 motores nuevos y 8 acordes en Stab y Lead. Patrón inicial −9,5 LUFS | |
| 2026-12-30 | 3.6 | Acid con motor propio y 5 modelos de SUB. Patrón inicial −9,5 LUFS. El nivel del acid varía 3,5 dB en todo el recorrido de la resonancia | |
| 2026-12-30 | 3.5 | Patrón inicial −9,4 LUFS. 19 modelos de batería, 2 a 4 variantes por golpe | |
| 2026-12-30 | 3.4 | Patrón inicial de −19,3 a −9,7 LUFS, pico −1,0 dBFS. 6 modelos de bombo. A igual volumen, la diferencia golpe/hueco baja 1,4 dB (de 10,3 a 8,9). Falta probar en móvil real | |
| 2026-12-30 | Plan | Documento creado. Medidas de partida tomadas en v3.3 | |
