# Módulo Convocatoria (StatBench360)

Artifact (prototipo web independiente): https://claude.ai/artifact/XajZ3r9BE9vyftmG5cnWEN (HTML autocontenido, sin dependencias).

**Integrado en la app (v19, 03/12/2026):** botón "Convocatoria" en la cabecera (junto a Inicio). Mismo código SB360 que el prototipo, así que ambos son compatibles entre sí.

## Qué hace
- Datos del partido: equipo, categoría, modalidad (F11/F8), jornada, rival, fecha, hora, local/visitante, campo, sistema.
- Pizarra: campo vertical con fichas (dorsal + nombre). Tocar jugador → tocar posición, o arrastrar. Arrastrar una ficha a zona libre ajusta su posición.
- Estados: Titular (T), Banquillo (B), No convocado (N). Capitán, dorsal, posición editables.
- Sistemas: los de la app. F11: 4-4-2, 4-3-3, 4-2-3-1, 3-5-2, 3-4-3, 4-5-1, 5-3-2, 4-1-4-1. F8: 3-3-1, 2-3-2, 3-2-2, 2-4-1, 3-1-3, 2-2-3. (El prototipo web también tenía 1-3-2-1 en F8; la app lo sustituye por el sistema por defecto al importar.)
- Validación: titulares completos, portero, dorsales únicos y no vacíos entre convocados, categoría/jornada/rival obligatorios. En la app el máximo de convocados no se controla.
- Copiar convocatoria (v20) y cargar plantilla desde histórico, Inicio o fichero .csv/.txt (v21).

## Compartir por WhatsApp
Mensaje legible + código `SB360.<v>.<datos>` (v=1: JSON deflate-raw; v=0: JSON sin comprimir). Base64url con `/`→`.` (evita que WhatsApp interprete `_` como cursiva). El importador busca el código con `/SB360\.([01])\.([A-Za-z0-9.\-]+)/`.
Ojo: un `.` final puede ser un carácter válido del código (`/` en base64). La app prueba primero el código entero y, si falla, lo prueba sin los puntos finales (el prototipo web los quitaba siempre y podía truncar el código).

Payload compacto:
```
{v:1, m:[equipo,categoria,modalidad,jornada,rival,fecha,hora,condicion,campo,maxConv],
 f:"4-3-3", s:[[x,y],...], c:indiceCapitan,
 p:[[id,nombre,dorsal,pos,estado('T'|'B'|'N'),slot|-1],...]}
```
x,y en % del campo (y=0 portería rival, y=100 portería propia). Slot 0 = portero. En la app el id del jugador es su `pid` permanente (se emparejan por pid y, si no, por nombre). Todo lo importado se sanea (longitudes, ids, dorsales numéricos, máx. 60 jugadores).

## Publicar en el dispositivo
- Solo con el partido sin empezar (`status==='setup'` y `matchResetted`); si no, avisa de pulsar "Resetear / Nuevo".
- Actualiza: modalidad, sistema, categoría (`match.category`, campo nuevo en "Datos del partido" y en el histórico), jornada, fecha, local/visitante y rival (en el lado contrario al propio), plantilla (nombre, dorsal, posición, estado, capitán), posiciones en el campo (`fieldPos`). Los jugadores nuevos se crean; los que no están en la convocatoria pasan a "No convocado". Hace copia automática antes.
- Guardado en `localStorage`: `statbench360_conv_v1` = {d: borrador, pubs: historial (máx. 30)}.
- Evento `window` `sb360:convocatoria-publicada`.
- Hora y campo solo viajan en el mensaje; la app no los guarda en el partido.

## Modo online (v23, 03/12/2026)
Equipo en la nube con Supabase (URL y clave *publishable* van dentro de la app; son públicas por diseño). Script: `supabase_statbench360.sql` (se ejecuta una vez en SQL Editor cambiando `CAMBIA_ESTA_CLAVE`).
- Tablas cerradas (RLS); acceso solo por funciones RPC `sb360_create_team / push / pull / rotate / wipe`. Los códigos se guardan como hash sha256.
- Dos códigos de 12 caracteres: **edición** (puede subir) y **solo lectura**. Alta de equipo con la clave de alta.
- App: Configuraciones y copias → **Modo online** (crear equipo / entrar con código / sincronizar / cambiar códigos / salir / borrar equipo). Casilla de consentimiento del club (datos de menores).
- Sincronización local-first: sube al guardar un partido (edición), baja al abrir la app y al volver a primer plano (cada 90 s como máximo). Los borrados locales no se propagan. El teamId se comparte con un elemento `__team__`.
- Convocatorias: en el módulo, "Subir esta convocatoria" y "Ver las del equipo" (abrir, copiar o publicar). Se suben solas al publicar si hay código de edición.
- Probado con Postgres local y Playwright (alta, lectura/edición, bajada, rotación, borrado). **No probado contra el Supabase real ni en móvil.**
