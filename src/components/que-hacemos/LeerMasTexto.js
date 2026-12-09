"use client";

import { useState } from "react";

export default function LeerMasTexto({ resumen, continuacion }) {
  const [expandido, setExpandido] = useState(false);

  return (
    <>
      <p>
        {resumen}
        <span className="hidden sm:inline">{continuacion}</span>
        {!expandido && (
          <>
            {" "}
            <button
              type="button"
              className="inline cursor-pointer border-0 bg-transparent p-0 align-baseline font-semibold text-[#2c439c] underline underline-offset-2 sm:hidden"
              onClick={() => setExpandido(true)}
            >
              Leer más
            </button>
          </>
        )}
        {expandido && <span className="sm:hidden">{continuacion}</span>}
      </p>
      {expandido && (
        <button
          type="button"
          className="mt-1 block cursor-pointer border-0 bg-transparent p-0 font-semibold text-[#2c439c] underline underline-offset-2 sm:hidden"
          onClick={() => setExpandido(false)}
        >
          Ver menos
        </button>
      )}
    </>
  );
}
