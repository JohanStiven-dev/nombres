/**
 * server.js
 * Servidor Express principal para Name Splitter API
 */

const express = require('express');
const cors = require('cors');
const { parseNames } = require('./controllers/namesController');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));  // Permitir payloads grandes
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'Name Splitter API',
        timestamp: new Date().toISOString()
    });
});

// Main endpoint
app.post('/api/parse-names', parseNames);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint no encontrado'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error no manejado:', err);
    res.status(500).json({
        success: false,
        error: 'Error interno del servidor'
    });
});

// Start server
app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log(`✅ Name Splitter API ejecutándose en puerto ${PORT}`);
    console.log(`📍 Health check: http://localhost:${PORT}/health`);
    console.log(`🔗 Endpoint: POST http://localhost:${PORT}/api/parse-names`);
    console.log('='.repeat(50));
});
