const express = require('express');
const session = require('express-session');
const methodOverride = require('method-override');
const path = require('path');

const authRoutes = require('./routes/auth.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const libroRoutes = require('./routes/libro.routes');
const prestamoRoutes = require('./routes/prestamo.routes');

// Builds the Express app without connecting to MongoDB, so tests can use it.
// server.js passes the MongoDB session store; tests use the in-memory one.
function createApp({ sessionStore } = {}) {
  const app = express();

  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, 'views'));

  app.use(express.urlencoded({ extended: true }));
  app.use(methodOverride('_method'));
  app.use(express.static(path.join(__dirname, '..', 'public')));

  app.use(
    session({
      secret: process.env.SESSION_SECRET || 'development-secret',
      resave: false,
      saveUninitialized: false,
      store: sessionStore,
      cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 4,
      },
    }),
  );

  app.use((req, res, next) => {
    res.locals.usuario = req.session.usuario || null;
    res.locals.flash = req.session.flash || null;
    delete req.session.flash;
    next();
  });

  app.get('/', (req, res) => {
    res.redirect(req.session.usuario ? '/dashboard' : '/login');
  });

  app.use(authRoutes);
  app.use(dashboardRoutes);
  app.use('/libros', libroRoutes);
  app.use('/prestamos', prestamoRoutes);

  app.use((req, res) => {
    res
      .status(404)
      .render('error', { title: 'Page not found', message: 'The requested page does not exist.' });
  });

  return app;
}

module.exports = { createApp };
