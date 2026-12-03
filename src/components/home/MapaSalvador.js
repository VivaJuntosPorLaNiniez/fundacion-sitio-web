"use client";


import { useEffect, useMemo, useState } from "react";
import { geoIdentity, geoPath } from "d3-geo";

/* ---------- 1. Qué distritos pertenece a cada municipio ---------- */
const MUNICIPIOS = {
  "San Salvador Norte": ["Aguilares", "El Paisnal", "Guazapa"],
  "San Salvador Oeste": ["Apopa", "Nejapa"],
  "San Salvador Este": ["Ilopango", "San Martín", "Soyapango", "Tonacatepeque"],
  "San Salvador Centro": [ "Ayutuxtepeque", "Mejicanos","San Salvador","Cuscatancingo","Ciudad Delgado",
  ],
  "San Salvador Sur": [ "Panchimalco","Rosario de Mora","San Marcos","Santiago Texacuangos","Santo Tomás",
  ],
};

/* ---------- 2. Sombrear los municipios ---------- */
const COLORES = {
  "San Salvador Centro": {
    base: "#D04598",
    tonos: ["#FFB0FE", "#FFB0FE", "#FFB0FE", "#FFB0FE", "#FFB0FE"],
  },
  "San Salvador Este": {
    base: "#f3b01c",
    tonos: ["#FFF882", "#FFF882 ", "#FFF882 ", "#FFF882"],
  },
};
const GRIS = "#B5BBD4"; // resto del departamento


/* ---------- 3. Verificar nombres correctos respecto al geojson que descargue */
const normalizar = (s = "") =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/^ciudad /, "");

// distrito -> municipio
const DISTRITO_A_MUNICIPIO = {};
Object.entries(MUNICIPIOS).forEach(([muni, distritos]) =>
  distritos.forEach((d) => (DISTRITO_A_MUNICIPIO[normalizar(d)] = muni))
);

// me daba error y es que el geo.json que descargué trae diferentes nombres por 
// precaución, se pone estos nombres alternativos
const nombreDe = (f) =>
  f.properties?.shapeName ||
  f.properties?.NAME_2 ||
  f.properties?.name ||
  f.properties?.NOMBRE ||
  "";

const W = 600;
const H = 600;

export default function MapaSanSalvador() {
  const [geo, setGeo] = useState(null);
  const [hover, setHover] = useState(null);
  const [seleccion, setSeleccion] = useState(null);

  useEffect(() => {
    fetch("/geo/san-salvador-distritos.geojson")
      .then((r) => r.json())
      .then(setGeo)
      .catch(console.error);
  }, []);

  /*  19 distritos de San Salvador */
  const features = useMemo(() => {
    if (!geo) return [];
    const fs = geo.features.filter((f) => DISTRITO_A_MUNICIPIO[normalizar(nombreDe(f))]);

    if (process.env.NODE_ENV === "development" && fs.length !== 19) {
      console.warn(
        `[Mapa] Se encontraron ${fs.length} de 19 distritos. Revisa los nombres en properties:`,
        geo.features[0]?.properties
      );
    }
    return fs;
  }, [geo]);

  
  const path = useMemo(() => {
    if (!features.length) return null;

    const K = Math.cos((13.7 * Math.PI) / 180); // latitud media de San Salvador
    const transformar = (coords) =>
      typeof coords[0] === "number"
        ? [coords[0] * K, coords[1]]
        : coords.map(transformar);

    const planas = features.map((f) => ({
      ...f,
      geometry: { ...f.geometry, coordinates: transformar(f.geometry.coordinates) },
    }));

    const proyeccion = geoIdentity()
      .reflectY(true) // el eje Y del SVG crece hacia abajo
      .fitSize([W, H], { type: "FeatureCollection", features: planas });

    // Guardamos cada feature transformado junto a su path
    const generador = geoPath(proyeccion);
    const mapa = new Map(features.map((f, i) => [f, generador(planas[i])]));
    return (f) => mapa.get(f);
  }, [features]);

  const activo = hover ?? seleccion;

  if (!path) {
    return <p className="p-6 text-center text-sm text-gray-500">Cargando mapa…</p>;
  }

  return (
    <section className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl bg-white">
      <header className="bg-[#364A9A] px-4 py-5 text-center">
        <p className="text-2xl font-bold text-white sm:text-3xl">
          Territorio de implementación
        </p>
      </header>

       <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-6 p-6 sm:p-10 lg:p-12 lg:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)]">
        <div className="flex items-center justify-center rounded-[2rem] bg-[#dbeafe] p-4 sm:p-8">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full max-w-[600px]"
            role="group"
            aria-label="Mapa interactivo del departamento de San Salvador"
            onClick={() => setSeleccion(null)}
          >
            {features.map((f) => {
              const distrito = nombreDe(f);
              const muni = DISTRITO_A_MUNICIPIO[normalizar(distrito)];
              const config = COLORES[muni];
              const interactivo = Boolean(config);
              const encendido =
                interactivo &&
                activo?.municipio === muni &&
                activo?.distrito === distrito;
              const ubicacion = { municipio: muni, distrito };

              let relleno = GRIS;
              if (config) {
                const idx = MUNICIPIOS[muni].findIndex(
                  (d) => normalizar(d) === normalizar(distrito)
                );
                relleno = encendido
                  ? config.tonos[idx % config.tonos.length]
                  : config.base;
              }

              return (
                <path
                  key={distrito}
                  d={path(f)}
                  fill={relleno}
                  stroke="#1f2937"
                  strokeWidth={encendido ? 1.2 : 0.8}
                  className="cursor-pointer outline-none transition-all duration-300 ease-out focus:outline-none"
                  style={{
                    filter: encendido ? "drop-shadow(0 1px 2px rgba(0,0,0,0.25))" : "none",
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${distrito}, municipio ${muni}`}
                  onMouseEnter={() => setHover(ubicacion)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(ubicacion)}
                  onBlur={() => setHover(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSeleccion(ubicacion);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSeleccion(ubicacion);
                    }
                  }}
                />
              );
            })}
          </svg>
        </div>

        <aside className="rounded-[1.5rem] border border-white bg-[#dbeafe] p-6 shadow-lg sm:p-8">
          <h2 className="text-2xl font-bold text-[#4338ca]">Territorio de implementación</h2>

          <ul className="mt-8 space-y-5">
            {[
              ["San Salvador Centro", COLORES["San Salvador Centro"].base],
              ["San Salvador Este", COLORES["San Salvador Este"].base],
              ["Otros distritos", GRIS],
            ].map(([label, color]) => (
              <li key={label} className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="h-12 w-12 shrink-0 rounded-xl shadow-sm"
                  style={{ backgroundColor: color }}
                />
                <span className="font-semibold text-slate-950">{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t-2 border-[#cbd5e1] pt-8 text-center" aria-live="polite">
            <p className="text-sm font-bold uppercase tracking-wide text-slate-950">Viendo:</p>
            {activo ? (
              <>
                <h3 className="mt-2 text-2xl font-bold text-[#58a105]">{activo.distrito}</h3>
                <p className="mt-1 font-medium text-lg text-slate-700">{activo.municipio}</p>
              </>
            ) : (
              <p className="mt-3 text-[#58a105] text-2xl font-bold">Departamento de San Salvador</p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}