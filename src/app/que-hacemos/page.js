import Image from "next/image";
import { FundacionVideo } from "@/components/video/FundacionVideo";
import Background from "@/components/ui/Background";
import MarcoArriba from "@/components/ui/MarcoArriba";
import AreasTrabajo from "@/components/que-hacemos/AreasTrabajo";
import LeerMasTexto from "@/components/que-hacemos/LeerMasTexto";

export default function QueHacemosPage() {
  return (
    <section className="pb-8 sm:pb-12">
      <Background>
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <FundacionVideo
            vimeoId="1250709388"
            posterSrc="/portada_video.png"
            titulo="Video institucional de la fundación"
          />
        </div>
      </Background>
      <MarcoArriba />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h1 className="mt-12 text-3xl font-bold tracking-tight text-[#1a365d] sm:text-4xl">
          ¿Qué hacemos?
        </h1>
        <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:gap-8 text-justify">
          <div className="card w-125 max-w-full bg-100 card-md shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Misión</h2>
              <LeerMasTexto
                resumen="Somos una fundación que promueve el ejercicio de los derechos y el desarrollo integral de niñas, niños, adolescentes y sus familias,"
                continuacion=" fortaleciendo sus capacidades y generando oportunidades de desarrollo social y económico mediante alianzas estratégicas con los sectores público y privado."
              />
            </div>
          </div>
          <div className="card w-125 max-w-full bg-100 card-md shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Visión</h2>
              <LeerMasTexto
                resumen="Ser una fundación referente en la transformación social sostenible, donde niñas, niños, adolescentes, jóvenes y sus familias"
                continuacion=" ejerzan plenamente sus derechos, accedan a oportunidades de desarrollo integral y contribuyan a la construcción de comunidades, resilientes y ambientalmente responsables."
              />
            </div>
          </div>
        </div>
        <div className="mx-auto mt-9 max-w-150 mb-15">
          <div className="card card-side flex-col overflow-hidden rounded-[3rem] bg-[#394f9c] text-white shadow-xl sm:flex-row">
            <figure className="h-56 w-full shrink-0 sm:h-69.5 sm:w-[56%]">
              <img
                src="/recursos/valores.jpg"
                alt="Niña"
                className="h-full w-full object-cover"
              />
            </figure>
            <div className="card-body justify-center px-8 py-8 sm:px-12">
              <h2 className="card-title text-2xl font-bold">Valores</h2>
              <ul className="mx-auto w-fit list-disc list-inside text-left leading-[1.4] tracking-[0.2em] sm:mx-0 sm:w-auto">
                <li>Justicia</li>
                <li>Integridad</li>
                <li>Empatia</li>
                <li>Transparencia</li>
                <li>Inclusión</li>
                <li>Compromiso</li>
                <li>Unidad</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <AreasTrabajo />
      <div className="mx-auto mt-10 max-w-5xl px-4 sm:px-6">
        <div className="relative flex min-h-32 items-center rounded-[3rem] bg-[#82c341] px-6 py-6 pl-24 shadow-xl sm:min-h-34 sm:px-12 sm:py-8 sm:pl-36 lg:my-20">
          <Image
            src="/recursos/megafono.png"
            alt=""
            width={160}
            height={160}
            className="absolute -left-1 -top-6 z-10 h-24 w-24 object-contain sm:-left-3 sm:-top-8 sm:h-36 sm:w-36"
          />
          <p className="text-sm leading-relaxed text-black sm:text-base">
            Cada niña, niño y adolescente merece crecer protegido, valorado y
            con oportunidades para construir un mejor futuro. En Fundación Viva
            unimos esfuerzos con familias, comunidades y aliados estratégicos
            para hacer posible ese cambio.
          </p>
        </div>
      </div>
    </section>
  );
}