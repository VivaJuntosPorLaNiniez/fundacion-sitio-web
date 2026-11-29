import Slider from "@/components/home/Slider";
import Image from "next/image";
import Link from "next/link";
import CarouselProyectos from "@/components/home/CarouselTestimonios";
import MarcoArriba from "@/components/ui/MarcoArriba";
import MarcoAbajo from "@/components/ui/MarcoAbajo";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <main>
      <a href="https://www.flaticon.es/iconos-gratis/dia-de-los-ninos" title="día de los niños iconos" className="hidden">Día de los niños iconos creados por Iconfromus - Flaticon</a>
      {/* Slider automático con 4 imágenes */}
      <Slider />
      <MarcoArriba />
      <section className="bg-[#f9f9f8] px-5 py-14 sm:px-10 sm:py-16 lg:px-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(230px,0.8fr)_minmax(0,1.6fr)] md:gap-12">
          <div className="relative mx-auto flex h-70 w-94 items-center justify-center sm:h-75 sm:w-90 md:mx-0">
            <div
              aria-hidden="true"
              className="absolute left-0 top-1/2 aspect-square w-3/4 -translate-y-1/2 rounded-full bg-[#BADAFF]"
            />
            <Image
              src="/recursos/historia-home.png"
              alt="Niño representando parte de la historia de la fundación"
              width={800}
              height={1200}
              className="absolute right-0 top-1/2 aspect-square w-3/4 -translate-y-1/2 rounded-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-center text-2xl font-bold text-slate-950 md:text-left md:text-3xl">
              Nuestra historia
            </h2>
            <p className="mt-3 text-justify text-md leading-6 text-black sm:text-base">
              Desde el año 2010, trabajamos para que niños, niñas y adolescentes
              que enfrentan situaciones de vulnerabilidad encuentren protección,
              oportunidades y esperanza para construir su futuro.
            </p>
            <div className="mt-6 flex justify-center md:justify-end">
              <Link
                href="/sobre-nosotros/historia"
                className="inline-flex items-center gap-2 rounded-full bg-[#364A9A] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#2c439c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c439c]"
              >
                Leer más
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/*Importar Carrusel para proyectos destacados */}
      <CarouselProyectos />

      <MarcoAbajo />
    </main>
  );
}
