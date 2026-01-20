import * as XLSX from 'xlsx';

/**
 * Lee un archivo Excel y extrae nombres de la primera columna
 * @param {File} file - Archivo Excel
 * @returns {Promise<string[]>} Array de nombres
 */
export async function readExcelFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });

                // Tomar la primera hoja
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];

                // Convertir a JSON
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

                // Extraer primera columna (índice 0), filtrar vacíos
                const names = jsonData
                    .map(row => row[0])
                    .filter(name => name && typeof name === 'string' && name.trim().length > 0)
                    .map(name => String(name).trim());

                if (names.length === 0) {
                    reject(new Error('No se encontraron nombres en la primera columna del archivo'));
                    return;
                }

                resolve(names);
            } catch (error) {
                reject(new Error('Error leyendo el archivo Excel: ' + error.message));
            }
        };

        reader.onerror = () => {
            reject(new Error('Error al leer el archivo'));
        };

        reader.readAsArrayBuffer(file);
    });
}

/**
 * Exporta datos procesados a un nuevo archivo Excel
 * @param {Array} data - Array de objetos con nombres procesados
 * @param {string} filename - Nombre del archivo (opcional)
 */
export function exportToExcel(data, filename = 'nombres_procesados.xlsx') {
    try {
        // Preparar datos para export (solo las 4 columnas procesadas)
        const exportData = data.map(row => ({
            'Primer Nombre': row.primerNombre || '',
            'Segundo Nombre': row.segundoNombre || '',
            'Primer Apellido': row.primerApellido || '',
            'Segundo Apellido': row.segundoApellido || ''
        }));

        // Crear nuevo workbook
        const ws = XLSX.utils.json_to_sheet(exportData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Nombres Procesados');

        // Ajustar ancho de columnas
        const maxWidth = 30;
        ws['!cols'] = [
            { wch: maxWidth },
            { wch: maxWidth },
            { wch: maxWidth },
            { wch: maxWidth }
        ];

        // Descargar archivo
        XLSX.writeFile(wb, filename);

        return true;
    } catch (error) {
        console.error('Error exportando Excel:', error);
        throw new Error('Error al exportar archivo Excel');
    }
}

/**
 * Valida si un archivo es Excel
 * @param {File} file - Archivo a validar
 * @returns {boolean}
 */
export function isExcelFile(file) {
    const validTypes = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel.sheet.macroEnabled.12'
    ];

    const validExtensions = ['.xls', '.xlsx', '.xlsm'];

    return validTypes.includes(file.type) ||
        validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
}
