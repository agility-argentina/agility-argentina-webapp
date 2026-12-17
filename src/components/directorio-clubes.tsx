"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MapaGrupos } from "./mapa-grupos";

export type ClubDirectorio = {
  id: string;
  nombre: string;
  instagram: string | null; // usuario, sin @
  regiones: string[];
};

export function DirectorioClubes({
  clubes,
  regiones,
}: {
  clubes: ClubDirectorio[];
  regiones: string[];
}) {
  const [regionActiva, setRegionActiva] = useState("todas");
  const [resaltadas, setResaltadas] = useState<string[]>([]);
  const visibles = regionActiva === "todas" ? clubes : clubes.filter((c) => c.regiones.includes(regionActiva));
  // SD cuenta en sus dos regiones, igual que en el filtro.
  const gruposPorRegion = Object.fromEntries(
    regiones.map((r) => [r, clubes.filter((c) => c.regiones.includes(r)).length])
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[34px] leading-tight text-blue-900 font-semibold">
            Clubes y grupos homologados
          </h2>
          <p className="mt-2 text-[15px] text-slate-600">
            Conocé a quienes formamos el agility argentino.
          </p>
        </div>
        <p className="text-[13px] text-slate-500 tabular">
          <span>{visibles.length}</span> de {clubes.length} grupos
        </p>
      </div>

      <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filtrar clubes por región">
        <button
          onClick={() => setRegionActiva("todas")}
          aria-pressed={regionActiva === "todas"}
          className={`foco px-3.5 py-2 rounded-full text-[13px] font-semibold border transition-colors ${
            regionActiva === "todas"
              ? "bg-blue-900 text-white border-blue-900"
              : "bg-white text-slate-700 border-slate-300 hover:border-blue-600 hover:text-blue-900"
          }`}
        >
          Todas
        </button>
        {regiones.map((region) => (
          <button
            key={region}
            onClick={() => setRegionActiva(region)}
            aria-pressed={regionActiva === region}
            className={`foco px-3.5 py-2 rounded-full text-[13px] font-semibold border transition-colors ${
              regionActiva === region
                ? "bg-blue-900 text-white border-blue-900"
                : "bg-white text-slate-700 border-slate-300 hover:border-blue-600 hover:text-blue-900"
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] items-start">
        {/* En el celular no entra al lado: alcanza con los botones de región. */}
        <div className="hidden lg:block lg:sticky lg:top-24">
          <MapaGrupos
            gruposPorRegion={gruposPorRegion}
            regionActiva={regionActiva}
            resaltadas={resaltadas}
            onElegir={setRegionActiva}
          />
        </div>

        {visibles.length === 0 ? (
          <p className="py-10 text-center text-[14px] text-slate-500">
            Todavía no hay grupos homologados en esta región. Si entrenás ahí, podés iniciar el trámite de
            homologación.
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {visibles.map((club) => (
              // El hover también se activa al llegar con Tab (has-focus-visible), y
              // el movimiento lo apaga prefers-reduced-motion (globals.css).
              <li
                key={club.id}
                onMouseEnter={() => setResaltadas(club.regiones)}
                onMouseLeave={() => setResaltadas([])}
                onFocus={() => setResaltadas(club.regiones)}
                onBlur={() => setResaltadas([])}
                className="group relative flex flex-col rounded-lg border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg hover:shadow-blue-900/10 has-[a:focus-visible]:-translate-y-1 has-[a:focus-visible]:border-blue-600 has-[a:focus-visible]:shadow-lg has-[a:focus-visible]:shadow-blue-900/10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 rounded-t-lg bg-blue-600 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-has-[a:focus-visible]:scale-x-100"
                />
                <p className="text-[12px] text-slate-500">{club.regiones.join(" · ")}</p>
                <h3 className="mt-1 text-[17px] leading-snug text-blue-900 font-semibold transition-colors group-hover:text-blue-600">
                  {club.nombre}
                </h3>
                {club.instagram && (
                  // El after estira el link para que se pueda tocar todo el panel.
                  <a
                    href={`https://www.instagram.com/${club.instagram}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram de ${club.nombre}: @${club.instagram}`}
                    className="foco mt-1 self-start inline-flex items-center gap-1 text-[13.5px] text-blue-700 font-semibold break-all after:absolute after:inset-0 after:rounded-lg"
                  >
                    @{club.instagram}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0 opacity-0 -translate-x-1 translate-y-1 transition duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-has-[a:focus-visible]:opacity-100 group-has-[a:focus-visible]:translate-x-0 group-has-[a:focus-visible]:translate-y-0"
                    />
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
