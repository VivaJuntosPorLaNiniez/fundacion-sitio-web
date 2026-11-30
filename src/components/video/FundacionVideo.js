"use client";

import { useState } from "react";
import Image from "next/image";

export function FundacionVideo({
  vimeoId,
  posterSrc,
  titulo = "Video institucional de la fundación",
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerUrl = new URL(`https://player.vimeo.com/video/${vimeoId}`);
  playerUrl.searchParams.set("autoplay", "1");
  playerUrl.searchParams.set("app_id", "122963");

  return (
    <div className="relative w-full aspect-video overflow-hidden bg-black">
      {!isPlaying ? (
        /* Portada de video */
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Reproducir ${titulo}`}
          className="relative w-full h-full block cursor-pointer focus:outline-none"
        >
          <Image
            src={posterSrc}
            alt={titulo}
            fill
            sizes="100vw"
            unoptimized
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/30" />

          {/* Botón de play */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-black flex items-center justify-center shadow-xl">
              <svg
                className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </button>
      ) : (
        /* carga el iframe de Vimeo al hacer clic */
        <iframe
          src={playerUrl.toString()}
          title={titulo}
          className="absolute inset-0 w-full h-full border-0"
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      )}
    </div>
  );
}