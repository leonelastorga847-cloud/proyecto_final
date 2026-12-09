// connect-mongo 6 exporta la clase con nombre (ya no como módulo por defecto).
const { MongoStore } = require('connect-mongo');
require('dotenv').config();

const { connectDb } = require('./src/config/db');
const { createApp } = require('./src/app');

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error(
    'MONGODB_URI is required. Copy .env.example to .env and configure MongoDB Atlas.',
  );
}

const app = createApp({ sessionStore: MongoStore.create({ mongoUrl: mongoUri }) });

const port = process.env.PORT || 3000;

connectDb(mongoUri).then(() => {
  app.listen(port, () => {
    console.log(`BiblioApp running on http://localhost:${port}`);
  });
});
