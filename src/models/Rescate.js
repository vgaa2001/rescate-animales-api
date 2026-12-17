const mongoose = require('mongoose');

const rescateSchema = new mongoose.Schema(
  {
    nombreAnimal: {
      type: String,
      required: [true, 'El nombre del animal es obligatorio'],
      trim: true,
      maxlength: [60, 'El nombre no puede superar 60 caracteres']
    },
    especie: {
      type: String,
      required: [true, 'La especie es obligatoria'],
      enum: {
        values: ['Perro', 'Gato', 'Ave', 'Conejo', 'Otro'],
        message: 'Especie no válida: {VALUE}'
      }
    },
    raza: { type: String, trim: true, default: 'Mestizo' },
    sexo: {
      type: String,
      enum: ['Macho', 'Hembra', 'Desconocido'],
      default: 'Desconocido'
    },
    edadAproximada: {
      type: Number,
      min: [0, 'La edad no puede ser negativa'],
      max: [30, 'La edad no puede superar 30 años']
    },
    estadoSalud: {
      type: String,
      enum: ['Bueno', 'Regular', 'Grave', 'Crítico'],
      default: 'Regular'
    },
    descripcion: { type: String, trim: true, maxlength: 500 },
    ubicacion: {
      direccion: { type: String, required: [true, 'La dirección del rescate es obligatoria'], trim: true },
      ciudad: { type: String, required: [true, 'La ciudad es obligatoria'], trim: true }
    },
    fechaRescate: { type: Date, default: Date.now },
    estado: {
      type: String,
      enum: {
        values: ['Reportado', 'En rescate', 'Rescatado', 'En adopción', 'Adoptado'],
        message: 'Estado no válido: {VALUE}'
      },
      default: 'Reportado'
    },
    reportadoPor: {
      nombre: { type: String, required: [true, 'El nombre de quien reporta es obligatorio'], trim: true },
      telefono: {
        type: String,
        trim: true,
        match: [/^[0-9+\-\s]{7,15}$/, 'Teléfono no válido']
      },
      email: {
        type: String,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Correo no válido']
      }
    }
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Rescate', rescateSchema);
