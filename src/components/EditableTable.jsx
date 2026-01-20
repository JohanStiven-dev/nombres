import React, { useState, useEffect } from 'react';

export default function EditableTable({ data, onDataChange }) {
    const [editedData, setEditedData] = useState(data);
    const [editedCells, setEditedCells] = useState(new Set());

    useEffect(() => {
        setEditedData(data);
        setEditedCells(new Set());
    }, [data]);

    const handleCellEdit = (index, field, value) => {
        const newData = [...editedData];
        newData[index] = {
            ...newData[index],
            [field]: value
        };
        setEditedData(newData);

        // Marcar celda como editada
        const cellKey = `${index}-${field}`;
        setEditedCells(prev => new Set([...prev, cellKey]));

        // Notificar cambios al padre
        if (onDataChange) {
            onDataChange(newData);
        }
    };

    const isCellEdited = (index, field) => {
        return editedCells.has(`${index}-${field}`);
    };

    if (!editedData || editedData.length === 0) {
        return null;
    }

    return (
        <div className="w-full overflow-x-auto shadow-lg rounded-lg border border-gray-200">
            <div className="max-h-[600px] overflow-y-auto">
                <table className="w-full bg-white">
                    <thead className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-500 text-white z-10">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider border-r border-primary-400">
                                #
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider border-r border-primary-400">
                                Nombre Original
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider border-r border-primary-400">
                                Primer Nombre
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider border-r border-primary-400">
                                Segundo Nombre
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider border-r border-primary-400">
                                Primer Apellido
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                Segundo Apellido
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {editedData.map((row, index) => (
                            <tr
                                key={index}
                                className="hover:bg-gray-50 transition-colors"
                            >
                                <td className="px-4 py-3 text-sm text-gray-500 font-medium border-r border-gray-200">
                                    {index + 1}
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-700 border-r border-gray-200 bg-gray-50 font-medium">
                                    {row.original}
                                </td>
                                <td className="px-2 py-2 border-r border-gray-200">
                                    <input
                                        type="text"
                                        value={row.primerNombre}
                                        onChange={(e) => handleCellEdit(index, 'primerNombre', e.target.value)}
                                        className={`
                      w-full px-3 py-2 text-sm border rounded-md
                      focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                      transition-all
                      ${isCellEdited(index, 'primerNombre')
                                                ? 'bg-yellow-50 border-yellow-400 font-semibold'
                                                : 'bg-white border-gray-300 hover:border-gray-400'
                                            }
                    `}
                                    />
                                </td>
                                <td className="px-2 py-2 border-r border-gray-200">
                                    <input
                                        type="text"
                                        value={row.segundoNombre}
                                        onChange={(e) => handleCellEdit(index, 'segundoNombre', e.target.value)}
                                        className={`
                      w-full px-3 py-2 text-sm border rounded-md
                      focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                      transition-all
                      ${isCellEdited(index, 'segundoNombre')
                                                ? 'bg-yellow-50 border-yellow-400 font-semibold'
                                                : 'bg-white border-gray-300 hover:border-gray-400'
                                            }
                    `}
                                    />
                                </td>
                                <td className="px-2 py-2 border-r border-gray-200">
                                    <input
                                        type="text"
                                        value={row.primerApellido}
                                        onChange={(e) => handleCellEdit(index, 'primerApellido', e.target.value)}
                                        className={`
                      w-full px-3 py-2 text-sm border rounded-md
                      focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                      transition-all
                      ${isCellEdited(index, 'primerApellido')
                                                ? 'bg-yellow-50 border-yellow-400 font-semibold'
                                                : 'bg-white border-gray-300 hover:border-gray-400'
                                            }
                    `}
                                    />
                                </td>
                                <td className="px-2 py-2">
                                    <input
                                        type="text"
                                        value={row.segundoApellido}
                                        onChange={(e) => handleCellEdit(index, 'segundoApellido', e.target.value)}
                                        className={`
                      w-full px-3 py-2 text-sm border rounded-md
                      focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                      transition-all
                      ${isCellEdited(index, 'segundoApellido')
                                                ? 'bg-yellow-50 border-yellow-400 font-semibold'
                                                : 'bg-white border-gray-300 hover:border-gray-400'
                                            }
                    `}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {editedCells.size > 0 && (
                <div className="px-4 py-3 bg-yellow-50 border-t border-yellow-200">
                    <p className="text-sm text-yellow-800">
                        <svg className="inline w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        Has modificado {editedCells.size} {editedCells.size === 1 ? 'celda' : 'celdas'}.
                        Los cambios se reflejarán en el archivo descargado.
                    </p>
                </div>
            )}
        </div>
    );
}
