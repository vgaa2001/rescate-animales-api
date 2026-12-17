const mongoose = require('mongoose');

mongoose.set('sanitizeFilter', true); // evita inyección de operadores en consultas

const conectarDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('Falta la variable MONGODB_URI en el archivo .env');
    process.exit(1);
  }
  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB conectado: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = conectarDB;
