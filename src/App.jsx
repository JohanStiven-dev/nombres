import React, { useState } from 'react';
import FileUploader from './components/FileUploader';
import EditableTable from './components/EditableTable';
import { readExcelFile, exportToExcel } from './utils/excelHandler';

function App() {
    const [stage, setStage] = useState('upload'); // upload | processing | table
    const [processedData, setProcessedData] = useState([]);
    const [currentData, setCurrentData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState(null);

    const handleFileLoaded = async (file) => {
        setLoading(true);
        setError(null);
        setStage('processing');

        try {
            // 1. Leer nombres del Excel
            const names = await readExcelFile(file);
            console.log(`📄 ${names.length} nombres extraídos del Excel`);

            // 2. Enviar al backend para procesar
            const response = await fetch('/api/parse-names', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ names })
            });

            if (!response.ok) {
                throw new Error(`Error del servidor: ${response.status}`);
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Error procesando nombres');
            }

            // 3. Mostrar tabla editable
            setProcessedData(result.data);
            setCurrentData(result.data);
            setStats(result.stats);
            setStage('table');
            console.log('✅ Nombres procesados correctamente');

        } catch (err) {
            console.error('Error:', err);
            setError(err.message);
            setStage('upload');
        } finally {
            setLoading(false);
        }
    };

    const handleDataChange = (newData) => {
        setCurrentData(newData);
    };

    const handleExport = () => {
        try {
            exportToExcel(currentData, 'nombres_procesados.xlsx');
        } catch (err) {
            alert('Error al exportar: ' + err.message);
        }
    };

    const handleReset = () => {
        setStage('upload');
        setProcessedData([]);
        setCurrentData([]);
        setStats(null);
        setError(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Name Splitter
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Procesador inteligente de nombres latinoamericanos
                            </p>
                        </div>
                        {stage === 'table' && (
                            <button
                                onClick={handleReset}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                ← Nuevo Archivo
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Upload Stage */}
                {stage === 'upload' && (
                    <div className="animate-fade-in">
                        <div className="mb-8 text-center">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                                Sube tu archivo Excel
                            </h2>
                            <p className="text-gray-600">
                                El sistema leerá los nombres de la primera columna
                            </p>
                        </div>
                        <FileUploader onFileLoaded={handleFileLoaded} />

                        {error && (
                            <div className="mt-6 max-w-2xl mx-auto p-4 bg-red-50 border border-red-200 rounded-lg animate-fade-in">
                                <p className="text-sm text-red-600">❌ {error}</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Processing Stage */}
                {stage === 'processing' && (
                    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
                        <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-lg font-medium text-gray-700">Procesando nombres...</p>
                        <p className="text-sm text-gray-500 mt-2">Aplicando lógica de partículas y estructuración</p>
                    </div>
                )}

                {/* Table Stage */}
                {stage === 'table' && (
                    <div className="animate-slide-up">
                        {/* Stats */}
                        {stats && (
                            <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                                    <p className="text-sm text-gray-500 mb-1">Total de registros</p>
                                    <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                                </div>
                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                                    <p className="text-sm text-gray-500 mb-1">Procesados correctamente</p>
                                    <p className="text-3xl font-bold text-green-600">{stats.processed}</p>
                                </div>
                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                                    <p className="text-sm text-gray-500 mb-1">Con errores</p>
                                    <p className="text-3xl font-bold text-red-600">{stats.withErrors}</p>
                                </div>
                            </div>
                        )}

                        {/* Instructions */}
                        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <h3 className="text-sm font-semibold text-blue-900 mb-2">
                                💡 Instrucciones
                            </h3>
                            <ul className="text-sm text-blue-800 space-y-1">
                                <li>• Revisa cada nombre y corrige si es necesario haciendo clic en las celdas</li>
                                <li>• Las celdas editadas se resaltarán en amarillo</li>
                                <li>• Una vez validado todo, descarga el archivo Excel procesado</li>
                            </ul>
                        </div>

                        {/* Table */}
                        <EditableTable
                            data={processedData}
                            onDataChange={handleDataChange}
                        />

                        {/* Export Button */}
                        <div className="mt-6 flex justify-center">
                            <button
                                onClick={handleExport}
                                className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg shadow-lg hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105 flex items-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Descargar Excel Procesado
                            </button>
                        </div>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="mt-12 py-6 text-center text-sm text-gray-500 border-t border-gray-200">
                <p>Name Splitter © 2026 - Procesador inteligente de nombres latinoamericanos</p>
            </footer>
        </div>
    );
}

export default App;
