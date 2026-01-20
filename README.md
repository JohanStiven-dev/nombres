# Name Splitter

Aplicación web profesional para procesar nombres completos latinoamericanos y dividirlos en componentes estructurados (Primer Nombre, Segundo Nombre, Primer Apellido, Segundo Apellido).

## 🌟 Características

- **Procesamiento Inteligente**: Algoritmo robusto que detecta partículas de apellidos (DE, DEL, DE LA, SAN, VAN, etc.)
- **Tabla Editable**: Validación human-in-the-loop con celdas editables
- **Excel Import/Export**: Lee y escribe archivos Excel usando SheetJS
- **Interfaz Moderna**: UI construida con React y TailwindCSS
- **Drag & Drop**: Carga de archivos intuitiva

## 🚀 Instalación

### Backend

```bash
cd backend
npm install
npm start
```

El servidor estará disponible en `http://localhost:3001`

### Frontend

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📖 Uso

1. **Sube un archivo Excel** con nombres completos en la primera columna
2. **Revisa los resultados** en la tabla editable
3. **Corrige manualmente** cualquier nombre que necesite ajustes
4. **Descarga el Excel** procesado con 4 columnas estructuradas

## 🧠 Lógica de Negocio

### Partículas de Apellidos

El sistema detecta y une automáticamente estas partículas al apellido siguiente:
- DE, DEL, DE LA, DE LOS, DE LAS
- LA, LAS, LOS
- SAN, SANTA
- VAN, VON, VAN DER, VAN DEN
- MC, MAC
- DA, DO, DOS, DAS
- Y, O'

**Ejemplo**: 
```
"JUAN DE LA TORRE SANCHEZ" 
→ Primer Nombre: JUAN
→ Primer Apellido: DE LA TORRE
→ Segundo Apellido: SANCHEZ
```

### Casuística de Tokens

| Tokens | Regla | Ejemplo |
|--------|-------|---------|
| **2** | Nombre + 1er Apellido | JUAN PEREZ |
| **3** | Nombre + 1er Apellido + 2do Apellido | MARIA GARCIA LOPEZ |
| **4** | Nombre + 2do Nombre + 1er Apellido + 2do Apellido | CARLOS ANDRES LOPEZ MARTINEZ |
| **5+** | Excedentes → Segundo Nombre | JOSE MARIA ANGEL RODRIGUEZ DIAZ |

**Nota**: Para 3 tokens, el sistema asume por defecto la primera interpretación. Puedes corregir manualmente en la tabla si el caso específico requiere una división diferente.

## 🏗️ Arquitectura

```
nombres/
├── backend/
│   ├── server.js              # Servidor Express
│   ├── controllers/
│   │   └── namesController.js # Controller de API
│   └── utils/
│       └── nameParser.js      # Lógica de parsing ⭐
├── src/
│   ├── App.jsx                # Componente principal
│   ├── components/
│   │   ├── FileUploader.jsx   # Drag & drop
│   │   └── EditableTable.jsx  # Tabla editable ⭐
│   └── utils/
│       └── excelHandler.js    # SheetJS integration
└── package.json
```

## 🔧 Stack Tecnológico

**Frontend:**
- React 18 (Vite)
- TailwindCSS 3
- SheetJS (xlsx)

**Backend:**
- Node.js
- Express 4
- CORS

## 📝 API Reference

### POST /api/parse-names

Procesa un array de nombres completos.

**Request:**
```json
{
  "names": [
    "JUAN DE LA TORRE SANCHEZ",
    "MARIA JOSE GARCIA"
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "original": "JUAN DE LA TORRE SANCHEZ",
      "primerNombre": "JUAN",
      "segundoNombre": "",
      "primerApellido": "DE LA TORRE",
      "segundoApellido": "SANCHEZ"
    }
  ],
  "stats": {
    "total": 2,
    "processed": 2,
    "withErrors": 0
  }
}
```

## 🎨 Características de UI

- **Visual Feedback**: Celdas editadas se resaltan en amarillo
- **Sticky Header**: Header de tabla fijo durante scroll
- **Estadísticas**: Muestra total procesados y errores
- **Responsive**: Funciona en desktop y mobile
- **Animaciones**: Transiciones suaves con Tailwind

## 🧪 Testing Manual

Prueba estos casos de ejemplo:

```
JUAN PEREZ
MARIA JOSE GARCIA
CARLOS ANDRES LOPEZ MARTINEZ
PEDRO DE LA TORRE SANCHEZ
JOSE MARIA SAN MARTIN RODRIGUEZ
ANA MARIA FERNANDA GONZALEZ DIAZ RUIZ
```

## 📦 Producción

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
npm run build
```

El build estático estará en `/dist`

## 🤝 Contribuir

Este es un proyecto privado. Para sugerencias o mejoras, contacta al desarrollador.

## 📄 Licencia

MIT
