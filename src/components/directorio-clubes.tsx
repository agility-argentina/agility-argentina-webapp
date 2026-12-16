"use client";

import { useState } from "react";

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
  const visibles = regionActiva === "todas" ? clubes : clubes.filter((c) => c.regiones.includes(regionActiva));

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

      {visibles.length === 0 ? (
        <p className="mt-8 py-10 text-center text-[14px] text-slate-500">
          Todavía no hay grupos homologados en esta región. Si entrenás ahí, podés iniciar el trámite de
          homologación.
        </p>
      ) : (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibles.map((club) => (
            <li
              key={club.id}
              className="relative flex flex-col rounded-lg border border-slate-200 bg-white p-5 transition-colors has-[a:hover]:border-blue-600"
            >
              <p className="text-[12px] text-slate-500">{club.regiones.join(" · ")}</p>
              <h3 className="mt-1 text-[17px] leading-snug text-blue-900 font-semibold">{club.nombre}</h3>
              {club.instagram && (
                // El after estira el link para que se pueda tocar todo el panel.
                <a
                  href={`https://www.instagram.com/${club.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram de ${club.nombre}: @${club.instagram}`}
                  className="foco mt-auto pt-4 text-[13.5px] text-blue-700 hover:underline font-semibold break-all after:absolute after:inset-0 after:rounded-lg"
                >
                  @{club.instagram}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
