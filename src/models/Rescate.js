const mongoose = require('mongoose');

/**
 * Colección "rescates".
 * Atributos mínimos solicitados: id, titulo, descripcion, categoria, urgencia y estado.
 * Se agregan datos complementarios del animal, la ubicación y quien reporta.
 */
const rescateSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El título del caso es obligatorio'],
      trim: true,
      maxlength: [100, 'El título no puede superar 100 caracteres']
    },
    descripcion: {
      type: String,
      trim: true,
      maxlength: [500, 'La descripción no puede superar 500 caracteres']
    },
    categoria: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      enum: { values: ['Perro', 'Gato', 'Silvestre'], message: 'Categoría no válida: {VALUE}' }
    },
    urgencia: {
      type: String,
      required: [true, 'La urgencia es obligatoria'],
      enum: { values: ['Alta', 'Media', 'Baja'], message: 'Urgencia no válida: {VALUE}' }
    },
    estado: {
      type: String,
      enum: {
        values: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'],
        message: 'Estado no válido: {VALUE}'
      },
      default: 'Rescatado'
    },

    // ---- Datos complementarios ----
    nombreAnimal: { type: String, trim: true, maxlength: [60, 'El nombre no puede superar 60 caracteres'] },
    raza: { type: String, trim: true },
    sexo: { type: String, enum: ['Macho', 'Hembra', 'Desconocido'], default: 'Desconocido' },
    edadAproximada: {
      type: Number,
      min: [0, 'La edad no puede ser negativa'],
      max: [30, 'La edad no puede superar 30 años']
    },
    ubicacion: {
      direccion: { type: String, trim: true },
      ciudad: { type: String, trim: true }
    },
    reportadoPor: {
      nombre: { type: String, trim: true },
      telefono: { type: String, trim: true, match: [/^[0-9+\-\s]{7,15}$/, 'Teléfono no válido'] },
      email: { type: String, trim: true, lowercase: true, match: [/^\S+@\S+\.\S+$/, 'Correo no válido'] }
    },
    fechaRescate: { type: Date, default: Date.now }
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Rescate', rescateSchema);
