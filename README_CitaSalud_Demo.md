# CitaSalud · Demo funcional (v1.4)

Demo interactiva de la plataforma de citas médicas de CitaSalud, hecha para la presentación final de **Administración de Proyectos de TI** (UTD, 10°A Bis).

Todo está en **un solo archivo**: `citasalud-demo.html`. No necesita instalación, servidor ni internet (solo la tipografía Inter se descarga de Google Fonts; sin conexión usa una fuente del sistema y se ve casi igual).

---

## 1. Cómo abrirla

1. Descarga `citasalud-demo.html`.
2. Haz doble clic para abrirla en Chrome, Edge, Firefox o Safari.
3. En el celular, envía el archivo a tu teléfono y ábrelo desde el navegador.

> Los datos que captures se guardan en **el navegador de esa computadora** (localStorage). Para volver al estado inicial usa **Mi cuenta → Reiniciar demo**.

---

## 2. Guion sugerido para la exposición (3–4 minutos)

| Paso | Qué hacer | Qué decir |
|---|---|---|
| 1 | Abre la demo. Muestra la bienvenida y pulsa **Ingresar** (el correo y la contraseña ya vienen escritos). | Interfaz pensada para adultos mayores: letra grande y alto contraste. |
| 2 | En Inicio, muestra **Citas programadas** y filtra médicos por **Pediatría**. | RF05 y RF08: consulta de médicos por especialidad. |
| 3 | Toca a un médico, elige un **día** en el calendario y un **horario libre**. Los tachados están ocupados. | RF10: disponibilidad. Turnos de 30 min (RF13). |
| 4 | Elige "para quién" (tú o un familiar) y pulsa **Agendar cita**. Enseña el **código QR** del comprobante. | RF09 y RF12: cita sin empalmes. El QR lleva los datos de la cita para validarla en recepción. |
| 5 | Ve a **Mis citas**, pulsa **Ver QR** en una cita. Si una cita es en menos de 24 h, el botón sale bloqueado (la de mañana puede estarlo según la hora). Cancela otra. | RF14: solo se cancela con 24 h de anticipación. |
| 6 | Entra a **Familiares** y agrega uno vacío para mostrar los errores. | RF04 y validaciones. |
| 7 | En **Mi cuenta** muestra la **bitácora** y cambia el **tema oscuro**. | RNF01: bitácora de solo inserción. |
| 8 | Cierra sesión y pulsa **Crear una cuenta**; deja campos vacíos y luego una contraseña corta. | RF01 y RNF02: validaciones del registro. |

Tip: prueba el botón **atrás** del navegador o del celular en cualquier momento; regresa a la pantalla anterior sin perder lo que habías elegido.

---

## 3. Pantallas

| Pantalla | Qué hace |
|---|---|
| **Bienvenida** | Logo animado, "Crear una cuenta" e "Ingresar". |
| **Inicia sesión** | Valida que el correo tenga formato válido y que la contraseña no esté vacía. En la demo acepta cualquier combinación válida. |
| **Crea tu cuenta** | Valida campos obligatorios, correo, edad entera de 0 a 120, contraseña de 8 o más caracteres y confirmación. |
| **Inicio** | Saludo, citas programadas (tarjetas azules), búsqueda por nombre o especialidad, filtro por 15 especialidades y favoritos (estrella). |
| **Agendar cita** | Selector de médico, motivo de consulta, "¿para quién?", calendario mensual y horarios de 30 min. |
| **Cita confirmada** | Comprobante con paciente, médico, fecha, hora, lugar y costo, más folio y código QR. |
| **Mis citas** | Lista de citas confirmadas; botón **Ver QR** y cancelación con regla de 24 h. |
| **Familiares** | Alta de familiares (nombre, edad, parentesco) y acceso directo para agendarles cita. |
| **Mi cuenta** | Perfil, interruptor de tema, reinicio de la demo, cierre de sesión y bitácora de accesos. |

---

## 4. Reglas de negocio implementadas

| Regla | Dónde se ve | Requerimiento |
|---|---|---|
| Citas de 30 minutos | Horarios generados entre el inicio y fin de cada médico | RF13 |
| Sin empalmes | Horarios ocupados deshabilitados; al confirmar se revisa de nuevo | RF12 |
| Cancelar con ≥ 24 h | Botón deshabilitado y aviso en la cita | RF14 |
| Disponibilidad por médico | Calendario + horarios libres u ocupados | RF08, RF10 |
| Familiares | Se pueden agendar citas a nombre de ellos | RF04 |
| Validación de registro | Mensajes por campo | RF01 |
| Bitácora solo de inserción | Mi cuenta; solo se agregan registros | RNF01 |

**Médicos de ejemplo:** 20 médicos en 15 especialidades. Los tres primeros (Dra. Laura Ríos, Dr. Jorge Medina y Dra. Ana Salas) vienen de `db.js` de tu código; el resto es de ejemplo.

| Especialidad | Médicos |
|---|---|
| Cardiología | Dra. Laura Ríos · Dr. Jorge Medina |
| Pediatría | Dra. Ana Salas · Dr. Ricardo Beltrán |
| Medicina general | Dr. Héctor Lozano · Dra. Mariana Cuevas |
| Dermatología | Dr. Andrés Villalobos · Dra. Valeria Montes |
| Ginecología | Dra. Paola Ibarra · Dra. Teresa Quiñones |
| Oftalmología | Dr. Samuel Ortega |
| Traumatología | Dr. Iván Carrillo |
| Neurología | Dra. Lucía Fernández |
| Endocrinología | Dr. Gustavo Herrera |
| Nutrición | Dra. Karla Medrano |
| Psicología | Dr. Emilio Navarro (turno vespertino) |
| Geriatría | Dra. Rosa Elena Campos |
| Otorrinolaringología | Dr. Fernando Quezada |
| Odontología | Dra. Daniela Rangel |
| Urología | Dr. Pablo Arriaga |

Los horarios ocupados se generan de forma fija a partir del médico, la fecha y la hora, así que son siempre los mismos.

### Código QR de la cita

- Se genera al confirmar la cita y también desde **Mis citas → Ver QR**.
- Contiene en texto: folio (`CS-0001`), paciente, médico y especialidad, fecha, hora y lugar. Puedes escanearlo con la cámara del celular para ver esos datos.
- Es **estático**: se crea en el navegador con una librería incluida en el mismo archivo (qrcode-generator, licencia MIT), sin internet. Siempre se dibuja sobre fondo blanco para que se pueda leer incluso en tema oscuro.
- No hay un lector en recepción dentro de la demo; el QR sirve para mostrar el concepto.

---

## 5. Navegación

- Cada pantalla tiene su propia dirección (`#inicio`, `#agendar`, `#citas`, `#fam`, `#cuenta`, `#welcome`, `#login`, `#registro`).
- El botón **atrás** (flecha de la app, del navegador o del celular) regresa a la pantalla anterior.
- Al volver se conserva lo que ya habías elegido (médico, día, búsqueda, filtro) y la posición del scroll.
- El **logo** (menú lateral en escritorio, esquina superior derecha en celular y en la bienvenida) te lleva al inicio.
- Si no has iniciado sesión, las pantallas internas redirigen a la bienvenida.

## 6. Tema claro y oscuro

- La primera vez usa el tema de tu dispositivo.
- Cambia con el botón de sol o luna (flotante en bienvenida y login, arriba en Inicio) o con el interruptor de **Mi cuenta**.
- Tu elección se recuerda en el navegador.

## 7. Animaciones

- Las tarjetas y secciones entran con un desplazamiento suave al abrir una pantalla; al regresar solo hacen fundido.
- El logo late y dibuja su línea de pulso en la bienvenida.
- La confirmación de cita muestra una palomita que se dibuja.
- Los botones responden al toque, las tarjetas de médicos se elevan al pasar el cursor, el horario elegido "salta" y el icono de tema gira.
- Al cancelar, la cita se desliza y desaparece.
- Si el sistema tiene activada la opción **reducir movimiento**, las animaciones se desactivan.

## 8. Adaptación a pantallas

| Ancho | Diseño |
|---|---|
| Celular (< 640 px) | Una columna, barra de navegación inferior, tarjetas de citas deslizables. |
| Tableta (640–899 px) | Médicos en 3 columnas. |
| Escritorio (≥ 900 px) | Menú lateral con logo, formularios en dos columnas, bienvenida dividida en panel de marca y formulario. |

---

## 9. Cómo está construida

Un solo HTML con tres partes: estilos (CSS), una pequeña aplicación en JavaScript sin librerías y datos de ejemplo.

| Parte del código | Para qué sirve |
|---|---|
| `:root` y `data-theme` | Colores del proyecto (navy `#132a4b`, azul `#3d6fb0`, azul claro `#dce8f7`) y sus variantes oscuras. |
| `MED` | Lista de médicos de ejemplo. Aquí puedes agregar o editar. |
| `S` | Estado de la app: sesión, pantalla actual, citas, familiares, favoritos, bitácora. |
| `nav()` y `route()` | Navegación con historial por `#vista`. |
| `vAuth`, `vInicio`, `vAgendar`, `vCitas`, `vFam`, `vCuenta` | Cada pantalla. |
| `validar()` | Validaciones del registro (mismas reglas que tu `validarRegistro`). |
| `turnos()`, `puedeCancelar()`, `ocupado()` | Reglas de agenda (equivalentes a `generarTurnos` y `puedeCancelar`). |
| `qrText()` y `qrSvg()` | Arman el texto de la cita y dibujan el código QR en SVG. |
| Manejador de clics (`data-act`) | Una sola función decide qué hacer según el botón pulsado. |

**Personalizar:** para agregar un médico, copia una línea de `MED` y cambia `id` (y `k`, que varía el aspecto del avatar), nombre, especialidad, piso, consultorio, tarifa y horario (`i` inicio, `f` fin). Para el color principal, cambia `--navy` en `:root`.

---

## 10. Límites de la demo

- **No hay servidor ni base de datos.** Los datos viven en el navegador; no se comparten entre dispositivos.
- **No usa tu código Node/Express/SQLite.** Replica sus reglas y datos, pero no ejecuta sus pruebas Jest, Postman, Playwright ni Lighthouse.
- Las contraseñas no se guardan ni se cifran (en el sistema real se usa bcrypt).
- El inicio de sesión acepta cualquier correo con formato válido y cualquier contraseña.
- El expediente clínico y el pago no están en la demo.
- Los avatares de los médicos son ilustraciones, no fotografías.
- El QR no se valida contra ningún sistema; solo contiene los datos de la cita.

## 11. Problemas frecuentes

| Problema | Solución |
|---|---|
| Quiero empezar de cero | Mi cuenta → **Reiniciar demo**. |
| El tema no cambia | Revisa que el navegador permita guardar datos del sitio; el cambio igual funciona hasta que cierres la pestaña. |
| La letra se ve distinta | Sin internet no carga Inter y se usa la fuente del sistema. |
| Los horarios ocupados cambian | Dependen del día; cada día tiene los suyos y son siempre los mismos. |
| La cita de mañana no se deja cancelar | Es intencional: muestra la regla de 24 h (según la hora a la que abras la demo, puede quedar dentro o fuera de ese límite). |
