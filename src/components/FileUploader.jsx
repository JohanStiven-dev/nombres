import React, { useState, useCallback } from 'react';
import { isExcelFile } from '../utils/excelHandler';

export default function FileUploader({ onFileLoaded }) {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState(null);

    const handleDragEnter = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        setError(null);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            validateAndLoad(file);
        }
    }, []);

    const handleFileInput = useCallback((e) => {
        setError(null);
        const file = e.target.files[0];
        if (file) {
            validateAndLoad(file);
        }
    }, []);

    const validateAndLoad = (file) => {
        if (!isExcelFile(file)) {
            setError('Por favor, selecciona un archivo Excel válido (.xls, .xlsx)');
            return;
        }

        if (file.size > 10 * 1024 * 1024) {  // 10MB
            setError('El archivo es demasiado grande. Máximo 10MB');
            return;
        }

        onFileLoaded(file);
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`
          relative border-2 border-dashed rounded-xl p-12 text-center
          transition-all duration-300 cursor-pointer
          ${isDragging
                        ? 'border-primary-500 bg-primary-50 scale-[1.02]'
                        : 'border-gray-300 bg-white hover:border-primary-400 hover:bg-gray-50'
                    }
        `}
            >
                <input
                    type="file"
                    accept=".xls,.xlsx"
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                <div className="pointer-events-none">
                    {/* Icon */}
                    <svg
                        className={`mx-auto h-16 w-16 mb-4 transition-colors ${isDragging ? 'text-primary-500' : 'text-gray-400'
                            }`}
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                    >
                        <path
                            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>

                    <div className="flex flex-col items-center">
                        <p className="text-lg font-semibold text-gray-700 mb-1">
                            {isDragging ? 'Suelta el archivo aquí' : 'Arrastra tu archivo Excel aquí'}
                        </p>
                        <p className="text-sm text-gray-500 mb-4">
                            o haz clic para seleccionar
                        </p>
                        <p className="text-xs text-gray-400">
                            Archivos soportados: .xls, .xlsx (máximo 10MB)
                        </p>
                    </div>
                </div>
            </div>

            {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg animate-fade-in">
                    <p className="text-sm text-red-600 flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        {error}
                    </p>
                </div>
            )}
        </div>
    );
}
