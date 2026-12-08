# BiblioApp — guía para agentes

App web de catálogo de libros y préstamos. Node.js 22 + Express 4, MongoDB con Mongoose 8,
vistas EJS, sesiones con `express-session` y contraseñas con `bcrypt`.

## Estructura

- `server.js`: arranque. Lee `.env`, crea el almacén de sesiones en MongoDB, conecta y escucha.
- `src/app.js`: `createApp({ sessionStore })` arma la app Express (middleware, rutas, 404) sin
  conectarse a la base. Las pruebas la usan con sesiones en memoria.
- `src/routes/*.routes.js`: rutas. `auth` (login, registro, logout) es pública; `dashboard`,
  `/libros` y `/prestamos` exigen sesión (`src/middleware/auth.js`).
- `src/models/`: modelos de Mongoose (`Libro`, `Prestamo`, `Usuario`).
- `src/views/`: vistas EJS; `partials/header.ejs` y `partials/footer.ejs` van en todas las páginas.
- `public/styles.css`: todos los estilos (variables de color en `:root`). `public/app.js`: script del navegador.
- `src/seed.js`: datos de ejemplo. `src/utils/dates.js`: formato de fechas.

## Comandos

- `npm ci` — instalar dependencias.
- `npm test` — pruebas (`node --test`, carpeta `test/`). No necesitan MongoDB ni `.env`.
- `npm run format` — formatea con Prettier (`.prettierrc.json`); `npm run format:check` lo
  comprueba sin cambiar nada. El CI falla si el formato no coincide.
- `npm start` / `npm run dev` — necesitan `MONGODB_URI` en `.env`; no se usan para verificar cambios.

## Convenciones

- Interfaz en inglés (textos de botones y títulos), código con nombres en español
  (`libro`, `prestamo`, `usuario`). Mantén el estilo del archivo que edites.
- CommonJS (`require`), 2 espacios, comillas simples, punto y coma.
- Estilos solo en `public/styles.css`; reutiliza las variables de `:root`.

## Reglas

- Cambia solo los archivos que pide la tarea.
- No modifiques `src/models/`, `src/seed.js`, las rutas (URL y método) ni la autenticación,
  salvo que la tarea lo pida expresamente.
- No leas ni crees `.env`, no agregues dependencias y no toques `package.json`/`package-lock.json`
  salvo que la tarea lo pida.
- No toques `.github/`, `.coderabbit.yaml` ni la configuración de Prettier.
- Antes de terminar, ejecuta `npm run format` y después `npm test`, y deja las pruebas en verde. Si cambias una vista o
  una ruta pública, agrega o ajusta la prueba correspondiente en `test/`.
