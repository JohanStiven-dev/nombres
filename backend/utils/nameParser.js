/**
 * nameParser.js
 * Lógica robusta para dividir nombres completos latinoamericanos en componentes estructurados
 * 
 * Maneja:
 * - Partículas de apellidos (DE, DEL, DE LA, LA, SAN, etc.)
 * - Casuística de 2-5+ tokens
 * - Limpieza y normalización de texto
 */

// Partículas que deben unirse al apellido siguiente
const PARTICLES = [
  'DE LA',  // Debe ir primero (más específico)
  'DE LOS',
  'DE LAS',
  'DEL',
  'DE',
  'DA',
  'DO',
  'DOS',
  'DAS',
  'LA',
  'LAS',
  'LOS',
  'SAN',
  'SANTA',
  'VAN',
  'VON',
  'VAN DER',
  'VAN DEN',
  'MC',
  'MAC',
  'O\'',
  'Y'
];

/**
 * Normaliza el texto: trim, uppercase, elimina espacios múltiples
 * @param {string} text - Texto a normalizar
 * @returns {string} Texto normalizado
 */
function normalizeText(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }
  
  return text
    .trim()
    .toUpperCase()
    .replace(/\s+/g, ' ')  // Múltiples espacios → un solo espacio
    .replace(/[^\w\s\u00C0-\u017F']/g, '');  // Mantener solo letras, espacios, acentos y apóstrofes
}

/**
 * Une partículas con el token siguiente
 * Ejemplo: ["JUAN", "DE", "LA", "TORRE"] → ["JUAN", "DE LA TORRE"]
 * @param {string[]} tokens - Array de tokens
 * @returns {string[]} Tokens con partículas unidas
 */
function mergeParticles(tokens) {
  const result = [];
  let i = 0;
  
  while (i < tokens.length) {
    let currentToken = tokens[i];
    let particleFound = false;
    
    // Buscar si el token actual inicia una partícula
    for (const particle of PARTICLES) {
      const particleTokens = particle.split(' ');
      
      // Verificar si hay suficientes tokens para formar la partícula completa
      if (i + particleTokens.length <= tokens.length) {
        const potentialParticle = tokens.slice(i, i + particleTokens.length).join(' ');
        
        if (potentialParticle === particle) {
          // Verificar que haya un token siguiente para unir
          if (i + particleTokens.length < tokens.length) {
            // Unir partícula con el siguiente token
            const nextToken = tokens[i + particleTokens.length];
            currentToken = particle + ' ' + nextToken;
            i += particleTokens.length + 1;  // Saltar partícula + siguiente token
            particleFound = true;
            break;
          }
        }
      }
    }
    
    if (!particleFound) {
      i++;
    }
    
    result.push(currentToken);
  }
  
  return result;
}

/**
 * Aplica la lógica de negocio según el número de tokens
 * @param {string[]} tokens - Tokens procesados (sin partículas separadas)
 * @returns {Object} Objeto con los 4 campos estructurados
 */
function applyBusinessLogic(tokens) {
  const result = {
    primerNombre: '',
    segundoNombre: '',
    primerApellido: '',
    segundoApellido: ''
  };
  
  switch (tokens.length) {
    case 0:
    case 1:
      // Nombre incompleto: asignar todo a primer nombre
      result.primerNombre = tokens[0] || '';
      break;
      
    case 2:
      // Nombre + 1er Apellido
      result.primerNombre = tokens[0];
      result.primerApellido = tokens[1];
      break;
      
    case 3:
      // DEFAULT: Nombre + 1er Apellido + 2do Apellido
      result.primerNombre = tokens[0];
      result.primerApellido = tokens[1];
      result.segundoApellido = tokens[2];
      break;
      
    case 4:
      // Nombre + 2do Nombre + 1er Apellido + 2do Apellido
      result.primerNombre = tokens[0];
      result.segundoNombre = tokens[1];
      result.primerApellido = tokens[2];
      result.segundoApellido = tokens[3];
      break;
      
    default:
      // 5+ tokens: Primero es nombre, últimos 2 son apellidos, resto va a segundo nombre
      result.primerNombre = tokens[0];
      result.primerApellido = tokens[tokens.length - 2];
      result.segundoApellido = tokens[tokens.length - 1];
      
      // Todos los tokens intermedios van al segundo nombre
      const middleTokens = tokens.slice(1, tokens.length - 2);
      result.segundoNombre = middleTokens.join(' ');
      break;
  }
  
  return result;
}

/**
 * Función principal: procesa un nombre completo y retorna componentes estructurados
 * @param {string} fullName - Nombre completo a procesar
 * @returns {Object} Objeto con primerNombre, segundoNombre, primerApellido, segundoApellido
 */
function parseName(fullName) {
  // 1. Normalizar
  const normalized = normalizeText(fullName);
  
  if (!normalized) {
    return {
      original: fullName,
      primerNombre: '',
      segundoNombre: '',
      primerApellido: '',
      segundoApellido: '',
      error: 'Nombre vacío o inválido'
    };
  }
  
  // 2. Tokenizar
  let tokens = normalized.split(' ').filter(t => t.length > 0);
  
  // 3. Unir partículas
  tokens = mergeParticles(tokens);
  
  // 4. Aplicar lógica de negocio
  const parsed = applyBusinessLogic(tokens);
  
  return {
    original: fullName,
    ...parsed
  };
}

/**
 * Procesa un array de nombres completos
 * @param {string[]} names - Array de nombres completos
 * @returns {Object[]} Array de objetos con nombres procesados
 */
function parseNamesBatch(names) {
  if (!Array.isArray(names)) {
    throw new Error('Se esperaba un array de nombres');
  }
  
  return names.map(name => parseName(name));
}

module.exports = {
  parseName,
  parseNamesBatch,
  // Exportar para testing
  normalizeText,
  mergeParticles,
  PARTICLES
};
