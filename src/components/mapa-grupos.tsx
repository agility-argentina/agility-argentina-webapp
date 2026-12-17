"use client";

import { PINES, TIERRA, VIEWBOX } from "./mapa-argentina-datos";

// Dónde va el pin de cada región. Es aproximado: todavía no tenemos las
// direcciones de los grupos. Para agregar un lugar, ver scripts/generar-mapa.mjs.
// La etiqueta muestra la región; el pin solo marca un lugar de referencia.
const UBICACIONES: Record<string, { pin: keyof typeof PINES; etiqueta: "derecha" | "abajo" }> = {
  "Buenos Aires": { pin: "laMatanza", etiqueta: "derecha" },
  "Santa Fe": { pin: "santaFe", etiqueta: "derecha" },
  // Abajo: a la derecha se pisaría con el pin de Santa Fe.
  Cuyo: { pin: "mendoza", etiqueta: "abajo" },
  Sur: { pin: "puertoMadryn", etiqueta: "derecha" },
};

const [, , ANCHO, ALTO] = VIEWBOX.split(" ").map(Number);

export function MapaGrupos({
  gruposPorRegion,
  regionActiva,
  resaltadas,
  onElegir,
}: {
  gruposPorRegion: Record<string, number>;
  regionActiva: string; // "todas" o el nombre de una región
  resaltadas: string[]; // regiones de la tarjeta que tiene el mouse encima
  onElegir: (region: string) => void;
}) {
  const regiones = Object.keys(gruposPorRegion).filter((r) => r in UBICACIONES);

  return (
    <figure>
      <div className="relative" style={{ aspectRatio: `${ANCHO} / ${ALTO}` }}>
        <svg viewBox={VIEWBOX} className="absolute inset-0 w-full h-full" aria-hidden="true">
          <path d={TIERRA} fill="#dbeafe" stroke="#93c5fd" strokeWidth={0.8} strokeLinejoin="round" />
        </svg>

        {regiones.map((region) => {
          const { pin, etiqueta } = UBICACIONES[region];
          const cantidad = gruposPorRegion[region];
          const activa = regionActiva === region;
          const encendida = activa || resaltadas.includes(region);
          const apagada = regionActiva !== "todas" && !activa && !encendida;

          return (
            <button
              key={region}
              type="button"
              onClick={() => onElegir(activa ? "todas" : region)}
              aria-pressed={activa}
              aria-label={`${region}: ${cantidad} ${cantidad === 1 ? "grupo" : "grupos"}`}
              style={{ left: `${PINES[pin].x}%`, top: `${PINES[pin].y}%` }}
              className={`foco group/pin absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-200 ${
                apagada ? "opacity-40 hover:opacity-100" : ""
              } ${encendida ? "z-10" : ""}`}
            >
              {encendida && (
                <span className="absolute inset-0 rounded-full bg-blue-400 motion-safe:animate-ping" aria-hidden="true" />
              )}
              <span
                className={`relative block rounded-full ring-[3px] ring-white shadow transition-transform duration-200 group-hover/pin:scale-125 ${
                  encendida ? "w-4 h-4 bg-blue-600 scale-110" : "w-3.5 h-3.5 bg-blue-500"
                }`}
              />
              <span
                className={`absolute whitespace-nowrap rounded px-1.5 py-0.5 text-[11.5px] font-semibold ring-1 transition-colors ${
                  etiqueta === "abajo" ? "top-full mt-1.5 left-1/2 -translate-x-1/2" : "left-full ml-2 top-1/2 -translate-y-1/2"
                } ${encendida ? "bg-blue-600 text-white ring-blue-600" : "bg-white/90 text-blue-900 ring-slate-200 group-hover/pin:ring-blue-600"}`}
              >
                {region} · {cantidad}
              </span>
            </button>
          );
        })}
      </div>
      <figcaption className="mt-3 text-[12px] text-slate-500">
        Ubicación aproximada. Tocá un punto para ver sus grupos.
      </figcaption>
    </figure>
  );
}
