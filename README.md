# Generador DIOT

Página web para generar el archivo de carga masiva de la DIOT (layout SAT de 54 campos, ejercicios 2025 en adelante) a partir del reporte de facturas recibidas en Excel.

- Arma la tabla dinámica por proveedor y detecta las columnas de IVA (16%, 8%, retenido, exento, tasa 0% y no objeto).
- Toma sólo las facturas antes de la primera fila de totales.
- RFC XAXX010101000 → proveedor global (15) con operación 87.
- Proveedores extranjeros (05): pide tipo de operación, ID fiscal, nombre y país del catálogo SAT.
- Genera el TXT en UTF-8, importes sin decimales y manifiesto en el campo 54.

El archivo de Excel se procesa en el navegador; no se envía a ningún servidor.
