/**
 * namesController.js
 * Controlador Express para procesar nombres
 */

const { parseNamesBatch } = require('../utils/nameParser');

/**
 * POST /api/parse-names
 * Recibe array de nombres, retorna array de objetos estructurados
 */
async function parseNames(req, res) {
    try {
        const { names } = req.body;

        // Validación de entrada
        if (!names) {
            return res.status(400).json({
                success: false,
                error: 'Se requiere el campo "names" en el body'
            });
        }

        if (!Array.isArray(names)) {
            return res.status(400).json({
                success: false,
                error: 'El campo "names" debe ser un array'
            });
        }

        if (names.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'El array "names" no puede estar vacío'
            });
        }

        if (names.length > 10000) {
            return res.status(400).json({
                success: false,
                error: 'Límite máximo: 10,000 nombres por request'
            });
        }

        // Procesar nombres
        const results = parseNamesBatch(names);

        // Estadísticas
        const stats = {
            total: results.length,
            withErrors: results.filter(r => r.error).length,
            processed: results.filter(r => !r.error).length
        };

        return res.json({
            success: true,
            data: results,
            stats
        });

    } catch (error) {
        console.error('Error en parseNames:', error);

        return res.status(500).json({
            success: false,
            error: 'Error procesando nombres: ' + error.message
        });
    }
}

module.exports = {
    parseNames
};
