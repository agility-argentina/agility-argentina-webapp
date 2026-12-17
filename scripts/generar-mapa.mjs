// Genera src/components/mapa-argentina-datos.ts: la silueta de Argentina
// (con las Malvinas) y la posición de cada pin, ya proyectadas a un viewBox.
// Se corre a mano solo si hay que agregar o mover un lugar:
//
//   npm i --no-save world-atlas topojson-client d3-geo
//   node scripts/generar-mapa.mjs
//
// Datos: Natural Earth 1:50m (dominio público), vía el paquete world-atlas.

import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { feature } from "topojson-client";
import { geoPath, geoTransverseMercator } from "d3-geo";

// [longitud, latitud]
const LUGARES = {
  laMatanza: [-58.56, -34.7],
  santaFe: [-60.7, -31.63],
  mendoza: [-68.83, -32.89],
  puertoMadryn: [-65.04, -42.77],
};

const require = createRequire(import.meta.url);
const topo = JSON.parse(readFileSync(require.resolve("world-atlas/countries-50m.json"), "utf8"));
const paises = feature(topo, topo.objects.countries).features;
// 032 = Argentina, 238 = Islas Malvinas
const tierra = { type: "FeatureCollection", features: paises.filter((f) => f.id === "032" || f.id === "238") };
if (tierra.features.length !== 2) throw new Error("No se encontraron Argentina y Malvinas en world-atlas.");

// Transversa de Mercator centrada en el país, como los mapas del IGN.
const proyeccion = geoTransverseMercator().rotate([64, 0]).fitWidth(160, tierra);
const path = geoPath(proyeccion).digits(1);
const [[x0, y0], [x1, y1]] = path.bounds(tierra);

// Margen a la derecha para las etiquetas de los pines.
const margen = 8;
const viewBox = [x0 - margen, y0 - margen, x1 - x0 + margen + 92, y1 - y0 + margen * 2].map((n) => Math.round(n));

const pines = Object.fromEntries(
  Object.entries(LUGARES).map(([clave, coord]) => {
    const [x, y] = proyeccion(coord);
    // En % del viewBox, para ubicar botones HTML encima del SVG.
    return [clave, { x: +(((x - viewBox[0]) / viewBox[2]) * 100).toFixed(2), y: +(((y - viewBox[1]) / viewBox[3]) * 100).toFixed(2) }];
  })
);

const salida = `// Generado por scripts/generar-mapa.mjs. No editar a mano.
export const VIEWBOX = "${viewBox.join(" ")}";
export const TIERRA = "${path(tierra)}";
export const PINES = ${JSON.stringify(pines, null, 2)} as const;
`;
writeFileSync(new URL("../src/components/mapa-argentina-datos.ts", import.meta.url), salida);
console.log("viewBox", viewBox.join(" "), "| path", path(tierra).length, "caracteres |", pines);
