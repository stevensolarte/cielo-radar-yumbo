# Cielo Radar Yumbo

**El tiempo en Yumbo y el Valle del Cauca (Colombia), con mapa y radar de lluvia en tiempo real.**

App web (PWA) centrada en Yumbo: arranca en el municipio, muestra el radar de lluvias
animado sobre un mapa interactivo y ofrece pronóstico por horas y días, calidad del
aire y búsqueda de cualquier lugar del Valle (Cali, Palmira, Buga, Jamundí…).

![Licencia](https://img.shields.io/badge/licencia-MIT-blue)
![Tipo](https://img.shields.io/badge/tipo-PWA--estática-success)
![Datos](https://img.shields.io/badge/datos-Open--Meteo%20·%20RainViewer-informational)

## Características

- **Radar de lluvia animado** (RainViewer) con línea de tiempo para ver la lluvia
  pasada y próxima sobre el mapa.
- **Mapa interactivo** (Leaflet) con base oscura, capa de referencia y satélite
  (ArcGIS / OpenStreetMap).
- **Pronóstico por horas y por días** con gráfica de precipitación (Open-Meteo).
- **Calidad del aire** por ubicación (Open-Meteo Air Quality).
- **Búsqueda de lugares** con autocompletado (geocodificación de Open-Meteo) y
  ubicación GPS con nombre de barrio/ciudad (BigDataCloud).
- **Lugares guardados**, cambio de unidades (°C/°F, mm/pulgadas) y panel de capas.
- **Instalable como app** (PWA) y **funciona sin conexión** una vez instalada
  (service worker con caché de la carcasa).
- Diseño oscuro pensado para lectura rápida en móvil, con Yumbo como pantalla
  de inicio por defecto.

## Datos y librerías

Todo funciona **sin API keys ni backend**: las fuentes son públicas y gratuitas.

| Fuente / librería | Uso |
| --- | --- |
| [Open-Meteo](https://open-meteo.com/) | Pronóstico, geocodificación y calidad del aire |
| [RainViewer](https://www.rainviewer.com/) | Teselas del radar de lluvia |
| [Leaflet](https://leafletjs.com/) (CDN) | Mapa interactivo |
| ArcGIS / OpenStreetMap | Teselas de mapa base y satélite |
| [BigDataCloud](https://bigdatacloud.net/) | Nombre del lugar a partir de coordenadas |

## Estructura del repositorio

```
cielo-radar-yumbo/
├── index.html            # La app completa (HTML + CSS + JS en un solo archivo)
├── manifest.webmanifest  # Manifest PWA (nombre, iconos, colores, instalación)
├── sw.js                 # Service worker (modo offline)
├── icon-192.png          # Icono PWA 192×192
├── icon-512.png          # Icono PWA 512×512 (normal y maskable)
├── vercel.json           # Cabeceras y caché para Vercel
├── .gitignore
├── LICENSE               # MIT
└── README.md
```

## Ejecutar en local

No necesita instalación ni dependencias:

1. Descarga o clona este repositorio.
2. Abre `index.html` en el navegador, **o** sirve la carpeta con cualquier
   servidor estático (recomendado para probar el modo offline y la instalación):

```bash
# con Python
python3 -m http.server 8000
# o con Node
npx serve .
```

3. Abre `http://localhost:8000`.

> Nota: el service worker y la instalación como app requieren servirse por
> `http(s)`, no por `file://`.

## Desplegar

Es un sitio 100 % estático: funciona en Vercel, Netlify, Cloudflare Pages o
GitHub Pages sin configuración adicional.

### Vercel (recomendado)

1. Sube este repositorio a GitHub (todo el contenido en la raíz del repo).
2. En [vercel.com/new](https://vercel.com/new) importa el repositorio.
3. Vercel lo detecta como sitio estático: deja todo por defecto y pulsa
   **Deploy**.

El archivo `vercel.json` incluido añade cabeceras de seguridad y una política
de caché adecuada (iconos 1 año, `sw.js` siempre fresco).

### Netlify

Arrastra la carpeta a [app.netlify.com/drop](https://app.netlify.com/drop) o
conecta el repo.

### GitHub Pages

En *Settings → Pages*, publica la rama `main` desde la raíz (`/`).

## Notas técnicas

- Sin backend: toda la lógica corre en el navegador y los lugares guardados
  viven en `localStorage` del dispositivo.
- Las peticiones meteorológicas y las teselas del mapa van siempre a la red
  (nunca se sirven de caché) para que los datos estén al día; solo la carcasa
  y las librerías CDN se cachean.
- El radar consulta los últimos frames disponibles de RainViewer y anima la
  línea de tiempo en pantalla.

## Licencia

[MIT](LICENSE) — libre para usar, modificar y publicar.
Los datos meteorológicos pertenecen a sus proveedores (Open-Meteo, RainViewer)
y las teselas de mapa a OpenStreetMap y Esri, con sus atribuciones.
