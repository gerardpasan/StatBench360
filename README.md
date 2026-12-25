<p align="center"><img src="logo_sb360.png" alt="StatBench360 by GpM1978" width="140"></p>

# StatBench360

**StatBench360** forma parte de **[Appsis360](https://appsis360.com)**, el catálogo de apps de Gerard Pasan Mora.

Usar la app: [statbench360.appsis360.com](https://statbench360.appsis360.com) · Ficha y capturas: [appsis360.com/apps/statbench360/](https://appsis360.com/apps/statbench360/) · Manual: [appsis360.com/apps/statbench360/manual/](https://appsis360.com/apps/statbench360/manual/)

Aplicación web para que el entrenador lleve las **estadísticas y el seguimiento de partidos de Fútbol 11 y Fútbol 8 en tiempo real**: marcador, goles, asistencias, tarjetas, cambios, minutos jugados y cronología. Funciona en el móvil, se puede instalar como app y se usa también **sin cobertura**.

> Por defecto los datos (partidos, plantilla e histórico) se guardan **solo en el navegador de cada dispositivo**. El **modo online** es opcional y se activa por equipo (ver más abajo). Este repositorio contiene únicamente la aplicación: no incluye datos de nadie.

## Funcionalidades

### Partido en directo
- **Directo:** cronómetro, descanso, marcador y registro rápido de gol, gol rival y tarjeta con un toque. Fila Gol / Tarjeta / Cambio / Nota arriba y bloque «Más» para el resto.
- **Menú del jugador:** al tocar a un jugador, gol, amarilla, roja, cambio o asistencia.
- **Cambios en 2 toques** (quién sale → quién entra), varios cambios en una ventana, cambios que no cuentan ventana y **planificador** con aviso (voz, vibración y pantalla).
- **Cronología editable:** editar o borrar cualquier suceso; el marcador y las estadísticas se recalculan solos.
- **Vista de campo** (opcional) por formación, con dorsales y nombres.
- **Fútbol 8:** 4 cuartos configurables, 8 titulares, cambios en las pausas y por lesión, minutos por cuartos completos, faltas por cuarto (doble penalti desde la 6.ª), expulsiones de 2 minutos o definitivas, doble amarilla y aviso de mínimo 2 cuartos por jugador.
- **Lesionados (norma 2026-27):** botón 🩹 *Lesión 1'* con cuenta atrás de 1 minuto, pastilla flotante y alarma de sonido, voz y vibración.
- **Notas temporales** durante el partido (no entran en el acta ni en el resumen).
- **Avisos** (Ajustes → Avisos): voz, frecuencia, funcionamiento con la pantalla apagada y prueba de sonido. Pantalla encendida y vibración durante el partido.

### Equipos, plantilla y calendario
- **Varios equipos:** arriba de Inicio está el equipo activo; tócalo para cambiar o añadir otro. Cada equipo guarda aparte plantilla, calendario, partidos, convocatorias, avisos y código online. Gestión en Ajustes → Mis equipos.
- **Plantilla:** pegar una lista de nombres, subir un .txt/.csv o crear jugadores a mano. Cada jugador tiene un **ID permanente**.
- **Calendario de la temporada:** carga el PDF de la federación (o pega su texto), elige tu equipo y, desde Inicio o Convocatoria, toca un partido para traer rival, jornada, fecha, local/visitante y campo. Actualizar = cargar el PDF nuevo. Leer el PDF necesita conexión la primera vez; sin conexión, pega el texto. Con el modo online se comparte con el equipo.
- **Nueva temporada** (Ajustes): archiva el histórico, vacía calendario y convocatorias y conserva la plantilla.

### Convocatorias
- **Una convocatoria por partido:** el botón amarillo *Convocatoria* de la cabecera abre la lista de partidos del calendario. Cada una tiene su estado: **Borrador → Lista → Cargada → Jugada** (con el resultado al guardar el partido). Puedes preparar varias de partidos futuros y cargarlas cuando toque.
- **¿Partir de otra convocatoria?** Al crear una pregunta siempre: la última jugada, otra en borrador/lista/cargada, o en blanco. Copia formación, titulares y banquillo.
- **Pizarra:** colocar titulares, banquillo y no convocados con dorsales; tocar una posición y elegir jugador, arrastrar o «Seleccionar varios».
- **Botones:** *Cargar en el partido* (pasa jornada, rival, fecha, formación y jugadores a Inicio), *Dar por terminada* (pasa a Lista), *Enviar imagen*, *Enviar como texto* y *Listado para jugadores (PDF)*.
- **Enviar:** imagen PNG para WhatsApp, mensaje de texto, o PDF para los jugadores. Entre dispositivos del equipo no hace falta enviar nada: con el modo online la convocatoria aparece sola en la lista de los demás (v43 quitó «Subir», «Ver las del equipo» y «Recibir una convocatoria», que duplicaban esto; v44 quitó «Duplicar» y «Copiar mensaje», que repetían «¿Partir de otra convocatoria?» y «Enviar como texto»). v45: sin posición junto al nombre en convocatorias, Inicio siempre plegado al abrir, convocatoria del partido en directo bloqueada, y «De la última jugada» usa el partido guardado más reciente. *Listado para jugadores (PDF)*: convocados y no convocados con jornada, rival, local/visitante, campo, fecha y hora, sin titulares ni capitán (v41). Campo nuevo en el editor: hora de convocatoria (sale en el PDF).
- **Próximo partido:** tarjeta en Inicio con su convocatoria y acciones directas.
- **Recuperar del histórico:** una jornada ya jugada sin convocatoria se puede crear desde el partido guardado (el histórico no guarda la formación, se ajusta a mano).

### Histórico y temporada
- **Acta:** estadísticas completas, PDF, CSV y **resumen en PDF visual** de una página para compartir.
- **Histórico y Temporada:** partidos guardados y acumulados por jugador (por ID, no por dorsal), con filtros. Marcadores siempre en orden local - visitante.
- **Minutos mínimos** (Ajustes → Minutos mínimos por jugador): fija un % y, en Temporada, se marca en rojo con ⚠ al jugador que no llegue a ese % del total de minutos de los partidos jugados. Columna % ordenable.
- **Informe de temporada en PDF**, con la columna %MIN y nota al pie.
- **Pasar partidos a otro dispositivo:** con el modo online llegan solos. Sin él, usa la copia completa de Ajustes y copias (guardar e importar). Desde v46 ya no hay «Enviar partidos» ni «Recibir partidos» en Partidos guardados.

### Modo online y datos
- **Modo online (opcional):** histórico, convocatorias y calendario compartidos por **código de equipo** (edición y solo lectura). El partido en directo sigue siendo local y funciona sin conexión.
- **Novedades del equipo:** una campana en la cabecera avisa de lo que hacen otros dispositivos con el código: convocatorias terminadas o cargadas, partidos guardados o actualizados y cambios en el calendario. Al abrir la app, si hay novedades, sale el panel.
- **Datos:** copias de seguridad completas bajo demanda, copias automáticas, PIN opcional y borrado con aviso previo. Al guardar una copia puedes **elegir dónde guardarla**.
- **Recorrido guiado** para usuarios nuevos y manual integrado (botón **Ayuda** de la cabecera).


### Novedades v47 (simplificar para quien no es técnico)
- **Asistente de primer uso:** la primera vez, con el equipo vacío, la app guía en 3 pasos (nombre y categoría, jugadores, calendario y equipo compartido opcionales). Solo sale una vez por dispositivo.
- **Ajustes más sencillos:** a la vista quedan Avisos, Mis equipos, Calendario, Minutos mínimos y Equipo compartido. Nueva temporada, PIN, copias y borrar datos están en «Avanzado» (plegado).
- **Estados de la convocatoria:** Preparando → Lista para enviar → En el partido → Finalizado.
- **Enlace de acceso al equipo compartido:** en «Dar acceso al equipo» se envía un enlace por WhatsApp; quien lo abre llega al equipo con el código ya puesto y solo marca la casilla y pulsa «Entrar». El enlace equivale al código: compártelo solo con quien deba entrar. Crear el equipo sigue necesitando la clave de alta.
- **Calendario:** «¿Qué PDF necesito y cómo debe ser?» explica el formato que lee la app (el «Calendario de Competiciones» de la federación, completo; sin hora; no sirve un escaneo).
- Al abrir la app, Inicio está plegado salvo «Datos del partido» cuando aún no hay partidos guardados.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La aplicación completa (un solo archivo). La primera línea indica la fecha y hora de generación de la versión. |
| `sw.js` | Service worker: guarda la app en el dispositivo para el uso sin conexión. |
| `manifest.webmanifest` | Permite instalarla como app en el móvil. |
| `icons/` | Iconos de la app. |
| `logo_sb360.png` | Logo de la app (solo se usa en este README). |
| `supabase_statbench360.sql` | Script del modo online (opcional). **No lo subas con tu clave de alta escrita.** |
| `LICENSE` | Licencia MIT. |

Para que la app funcione, `index.html`, `sw.js`, `manifest.webmanifest` y la carpeta `icons/` deben estar juntos, con `index.html` y `sw.js` en la raíz del repositorio.

## Publicar en GitHub Pages

1. Crea un repositorio **público** (por ejemplo `statbench360`) y sube los archivos anteriores a la raíz.
2. Entra en **Settings → Pages**.
3. En "Build and deployment", elige **Deploy from a branch**, rama **main** y carpeta **/(root)**. Pulsa **Save**.
4. Espera 1–2 minutos. La app quedará en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPOSITORIO/`.

El modo sin conexión necesita una dirección `https://`; GitHub Pages la proporciona. No funciona abriendo `index.html` como archivo local.

## Modo online (opcional)

Permite que varios entrenadores o delegados compartan el histórico y las convocatorias de un equipo con un código, usando un proyecto gratuito de [Supabase](https://supabase.com).

**Preparación (una sola vez, la hace el responsable):**

1. Crea un proyecto en Supabase (elige una región de la UE).
2. En **SQL Editor** pega `supabase_statbench360.sql`, cambia `CAMBIA_ESTA_CLAVE` por tu **clave de alta** y pulsa **Run**.
3. En `index.html` están las constantes `SB_URL` y `SB_KEY` con la URL del proyecto y la clave *publishable* (pública por diseño). Si usas otro proyecto, cámbialas por las tuyas. Nunca pongas la clave `service_role`, la `secret` ni la contraseña de la base de datos.

**Uso en la app:** Inicio → Ajustes y copias → **☁ Modo online**.

- **Crear un equipo online:** pide la clave de alta y genera dos códigos: **edición** (entrenadores) y **solo lectura** (delegados, familias).
- **Entrar con un código:** en cada dispositivo. Con el código de solo lectura no se puede subir nada.
- **Sincronización:** al guardar un partido se sube solo; al abrir la app o volver a ella se baja lo nuevo. También hay "Sincronizar ahora". Lo que se borra en un dispositivo no se borra en la nube.
- **Qué se comparte (v42):** nombre, categoría, modalidad y temporada del equipo; calendario; partidos del histórico; convocatorias en estado *Lista* o *Cargada* (con la hora de convocatoria); la **plantilla** de jugadores (nombre, dorsal y posición); el **% mínimo de minutos**; y los **borrados** de partidos y convocatorias hechos a propósito. Quien tiene el código de edición sube los cambios solo; el resto los recibe al abrir la app, al volver a ella o cada par de minutos desde Inicio. La plantilla solo se actualiza con el partido sin empezar (si llega con un partido en marcha, espera). El partido en directo **no** se comparte hasta que se guarda en el histórico. No hace falta cambiar nada en Supabase para esta versión.
- **Convocatorias y avisos:** al dar por terminada o cargar una convocatoria se sube sola (con código de edición); aparece sola en la lista de Convocatoria de los demás dispositivos. Los demás dispositivos reciben un aviso en la campana. Hace falta tener la v38 o posterior en todos los dispositivos.
- **Seguridad:** quien tenga el código puede ver los datos del equipo. Si se filtra, usa **Cambiar códigos**. **Borrar el equipo** elimina todo de la nube.
- Los datos se guardan sin cifrar en Supabase y el acceso solo es posible con el código. Incluyen nombres y estadísticas de jugadores, posiblemente menores: **pide el visto bueno del club** y la autorización de las familias antes de usarlo.
- El plan gratuito de Supabase puede **pausar el proyecto tras 7 días sin actividad**; se reactiva desde el panel.

## Instalar y usar sin conexión (en cada móvil)

Una sola vez, con Wi-Fi:

1. Abre la dirección de la app en Chrome (Android) o Safari (iPhone).
2. Pulsa el botón **Descarga App** de la cabecera y sigue los 3 pasos de la ventana:
   1. **Guardar la app** y espera a ver "Hecho".
   2. **Instalar el icono.**
      - **Android (Chrome):** pulsa "Instalar app"; si no aparece, menú ⋮ → "Instalar aplicación".
      - **iPhone / iPad (solo Safari):** no hay botón de instalar. Pulsa **Compartir** (cuadrado con flecha hacia arriba) → **"Añadir a pantalla de inicio"** → Añadir.
   3. **Comprobar.**
3. Abre siempre la app desde el icono nuevo. Una vez instalada, el botón Descarga App desaparece de la cabecera.
4. Prueba con el modo avión: debe aparecer **SIN CONEXIÓN** en la cabecera y funcionar el partido.

Sin conexión funcionan el partido, el cronómetro, el histórico, las copias, el PDF y el CSV. La voz depende de las voces instaladas en el móvil y en algunos teléfonos solo funciona con conexión.

## Compartirla con otras personas

Comparte **solo la dirección web**. Cada persona la instala en su móvil y empieza con el histórico vacío, porque los datos viven en su propio dispositivo. No compartas copias descargadas (`.json`) ni plantillas con IDs.

## Actualizar la app

1. Sustituye `index.html` (y `sw.js`) en el repositorio.
2. **Sube el número `VERSION`** en `sw.js` (por ejemplo, de `'v47'` a `'v48'`) para que todos los móviles renueven su copia.
3. Los móviles se actualizan solos al abrir la app con internet. La versión nueva se ve la segunda vez que se abre: basta con cerrarla del todo y volver a abrirla.

Una actualización normal no borra los datos de los usuarios.

## Datos y privacidad

- Sin modo online, todo se guarda en el almacenamiento local del navegador y no se envía nada a ningún servidor.
- Con el modo online activado, el histórico y las convocatorias del equipo también se guardan en tu proyecto de Supabase (ver la sección anterior). El partido en directo sigue siendo local.
- Si se borran los datos del navegador o se cambia de móvil, los datos se pierden. Haz **copias completas** de vez en cuando (Inicio → Copia completa) y guárdalas en tu nube o correo.
- Las copias automáticas están en el mismo navegador que el histórico; no sustituyen a una copia descargada.
- El **PIN** es una barrera sencilla para abrir la app; no cifra los datos.
- En iPhone, Safari puede borrar los datos de webs que no se usan en 7 días si la app no está instalada en la pantalla de inicio.

## Problemas típicos

| Síntoma | Solución |
| --- | --- |
| Error 404 al abrir la dirección | Comprueba que `index.html` esté en la raíz y espera unos minutos a que Pages publique. |
| La app se ve sin diseño | Ábrela una vez con internet y prepara el uso sin conexión. |
| "Guardar la app" dice que faltan recursos | Conéctate a internet y vuelve a pulsarlo. |
| El modo online dice "La clave de alta no es correcta" | La clave debe coincidir con la que pusiste en el script SQL. Repite el `update` de `sb360_config` con una clave sencilla. |
| El modo online dice "El servidor no está configurado" | Falta ejecutar el script SQL completo en Supabase. |
| No se actualiza en un móvil | Ciérrala del todo y ábrela con conexión. Como último recurso, haz antes una copia completa y borra los datos del sitio. |

## Tecnología

Archivo único en HTML y JavaScript, sin servidor propio. Usa Tailwind CSS, Font Awesome y jsPDF desde CDN (el modo sin conexión los guarda en el dispositivo). El modo online opcional usa funciones de base de datos de Supabase.

## Licencia

Licencia **MIT** © 2026 GpM1978. Puedes usar, copiar, modificar y compartir la aplicación, conservando el aviso de autor y la licencia. Se entrega "tal cual", sin garantía de ningún tipo.

El texto completo está en el archivo `LICENSE` del repositorio.

## Estilos (Tailwind)

Los estilos se sirven desde `tailwind.css`, generado a partir de `tailwind.config.js` (ya no se carga Tailwind desde un CDN externo, por seguridad).
Si añades clases nuevas de Tailwind en `index.html`, regenera el archivo:

```
npx tailwindcss@3 -c tailwind.config.js -i tailwind.src.css -o tailwind.css --minify
```
Los grises (`slate`) y los colores de La Salle se leen de variables CSS definidas en `tailwind.src.css`. Las paletas que elige el usuario con el botón 🎨 (`colores360.js`) solo cambian esas variables con `html[data-pal=…]`, así que siguen funcionando al regenerar `tailwind.css`.

