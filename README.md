# CitaSalud · Demo (React + Vite)

Plataforma de citas médicas para la presentación final de **Administración de Proyectos de TI** (UTD, 10°A Bis).
Es la misma demo del archivo HTML, reescrita como proyecto React listo para desplegar en **Vercel**.

- React 18 + Vite 5. Sin servidor ni base de datos: los datos se guardan en el navegador (localStorage).
- Navegación por hash (`#inicio`, `#agendar`…), así que recargar la página nunca da error 404.
- Código QR generado en el navegador con `qrcode-generator` (licencia MIT).

## 1. Probarlo en tu computadora

Necesitas [Node.js](https://nodejs.org) 18 o superior.

```bash
npm install
npm run dev        # abre http://localhost:5173
```

Para revisar la versión de producción:

```bash
npm run build      # genera la carpeta dist/
npm run preview    # sirve dist/ en http://localhost:4173
```

## 2. Desplegar en Vercel

### Opción A: desde GitHub (recomendada)

1. Crea un repositorio en GitHub y sube **el contenido de esta carpeta** (que `package.json` quede en la raíz del repositorio).
2. Entra a [vercel.com](https://vercel.com), inicia sesión y pulsa **Add New → Project**.
3. Elige el repositorio y pulsa **Import**.
4. Vercel detecta Vite solo. Debe mostrar:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Pulsa **Deploy**. En un minuto tendrás un enlace público `https://tu-proyecto.vercel.app`.

Cada vez que hagas `git push`, Vercel vuelve a publicar automáticamente.

### Opción B: con la terminal (sin GitHub)

```bash
npm install -g vercel
vercel login
vercel            # primera vez: responde las preguntas con Enter
vercel --prod     # publica en producción
```

## 3. Si algo sale mal en Vercel

| Problema | Solución |
|---|---|
| "No package.json found" o el build falla al instante | Subiste la carpeta equivocada. En Vercel entra a **Settings → General → Root Directory** y escribe la carpeta donde está `package.json`. |
| Error de versión de Node | En **Settings → General → Node.js Version** elige 20.x o 22.x. |
| Pantalla en blanco | Abre la consola del navegador (F12). Confirma que el Output Directory sea `dist`. |
| La letra se ve distinta | Inter se descarga de Google Fonts; sin conexión se usa la fuente del sistema. |

## 4. Estructura del proyecto

```
index.html              Entrada; aplica el tema antes de pintar
vercel.json             Configuración de Vercel (Vite, dist, rewrite a index.html)
src/
  main.jsx              Arranque de React
  App.jsx               Estado global, acciones y pantallas
  data.js               Médicos y especialidades de ejemplo (edita aquí)
  utils.js              Reglas: turnos de 30 min, cancelación 24 h, validaciones, texto del QR
  storage.js            Persistencia en localStorage y datos iniciales
  useRouter.js          Navegación con historial (#vista), atrás y scroll
  useTheme.js           Tema claro/oscuro
  styles.css            Estilos (paleta navy/azul, Inter, animaciones, modo oscuro)
  components/           Icon, Avatar, QR, Field, Nav, TopBar, Toast, SpecialtyModal
  screens/              Auth (bienvenida, login, registro), Home, Book, Appointments, Family, Account
```

## 5. Personalizar

- **Agregar un médico:** copia una línea de `src/data.js` y cambia `id`, nombre, especialidad, piso, consultorio, tarifa y horario (`i` inicio, `f` fin). `k` cambia el aspecto del avatar.
- **Color principal:** cambia `--navy` y `--azul` en `:root` de `src/styles.css`.
- **Datos iniciales:** `seed()` en `src/storage.js`.
- **Reiniciar la demo:** Mi cuenta → Reiniciar demo.

## 6. Límites

- No hay backend: los datos no se comparten entre dispositivos.
- El inicio de sesión acepta cualquier correo con formato válido; las contraseñas no se guardan.
- El QR es estático y no se valida contra ningún sistema.
