# Generador DIOT

Página web para generar el archivo de carga masiva de la DIOT (layout SAT de 54 campos, ejercicios 2025 en adelante) a partir del reporte de facturas recibidas en Excel.

- Arma la tabla dinámica por proveedor y detecta las columnas de IVA (16%, 8%, retenido, exento, tasa 0% y no objeto).
- Toma sólo las facturas antes de la primera fila de totales.
- RFC XAXX010101000 → proveedor global (15) con operación 87.
- Proveedores extranjeros (05): pide tipo de operación, ID fiscal, nombre y país del catálogo SAT.
- Genera el TXT en UTF-8, importes sin decimales y manifiesto en el campo 54.
- Dos layouts: **vigente** (54 campos, ejercicio 2025 en adelante) y **anterior** (23 campos, ejercicio 2024 y anteriores). Se elige solo según la fecha de las facturas y se puede cambiar a mano.

El archivo de Excel se procesa en el navegador; no se envía a ningún servidor.

## Seguridad

- **Sin conexión a servidores:** la política de seguridad (CSP) prohíbe a la página enviar datos a cualquier servidor (`connect-src 'none'`, `form-action 'none'`).
- **Sin terceros:** el lector de Excel (SheetJS 0.20.3, con CVE-2023-30533 y CVE-2024-22363 corregidas) y las fuentes se sirven desde este mismo sitio; no se cargan CDNs ni Google Fonts.
- **Integridad (SRI):** cada archivo lleva una huella SHA-384; si alguien lo altera, el navegador no lo ejecuta.
- **Anti-clickjacking:** la página se niega a funcionar dentro de un iframe de otro sitio.
- **Archivos validados:** sólo .xlsx/.xlsm/.xls/.csv de hasta 15 MB, con revisión de la firma interna; se leen valores, sin fórmulas ni macros. Máximo 40,000 renglones (límite del SAT).
- **Salida limpia:** se quitan pipes, saltos de línea y caracteres de control de nombres e IDs para no romper el layout de 54 campos.
- **Privacidad:** botón "Borrar todo ahora", borrado automático por inactividad y opción de no recordar datos de extranjeros en el equipo.
- Sin `innerHTML` ni `eval`: el contenido del Excel nunca se interpreta como código.

## Desarrollo

Edita `body.html`, `styles.css` o `app.js` y ejecuta `python3 build.py` para regenerar `index.html` (con sus huellas SRI) y `dist/artifact.html`.
