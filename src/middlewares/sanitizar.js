/**
 * Middleware de sanitización (prevención de XSS e inyección NoSQL).
 * - Elimina etiquetas HTML y esquemas peligrosos ("javascript:") de los textos.
 * - Elimina claves que empiezan con "$" o contienen "." (operadores de MongoDB).
 */
const limpiarTexto = (valor) =>
  valor
    .replace(/<[^>]*>/g, '')            // quita etiquetas HTML: <script>, <img ...>
    .replace(/javascript:/gi, '')       // quita URLs con javascript:
    .replace(/on\w+\s*=/gi, '')         // quita manejadores de eventos (onclick=, onerror=)
    .trim();

const sanitizar = (dato) => {
  if (typeof dato === 'string') return limpiarTexto(dato);
  if (Array.isArray(dato)) return dato.map(sanitizar);
  if (dato && typeof dato === 'object') {
    const limpio = {};
    for (const [clave, valor] of Object.entries(dato)) {
      if (clave.startsWith('$') || clave.includes('.')) continue;
      limpio[clave] = sanitizar(valor);
    }
    return limpio;
  }
  return dato;
};

const sanitizarPeticion = (req, res, next) => {
  if (req.body) req.body = sanitizar(req.body);
  next();
};

module.exports = { sanitizar, sanitizarPeticion };
