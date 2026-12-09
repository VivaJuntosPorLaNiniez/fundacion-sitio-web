/* Lo que tenia antes con los circulos sobrepuestos por si quieren reutilizar 
export default function UnetePage() {
	return (
		<section className="px-4 sm:px-6 py-8 sm:py-12">

        <div className="hero relative w-full min-h-[420px] sm:min-h-[520px] md:min-h-[620px] overflow-hidden"

style={{

backgroundImage:

"url(/recursos/banerninos.jpg)",

backgroundSize: "cover",

backgroundPosition: "center", 

}}
>

 <div className="hero-overlay"></div>
 <div className="hero-content text-neutral-content text-center">
 <div className="w-full max-w-5xl mx-auto px-4">
	<h1 className="mb-5 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">Únete a Nosotros</h1>
	<p className="mb-10 text-base sm:text-lg md:text-xl lg:text-2xl">Descubre cómo puedes contribuir al desarrollo de la niñez.</p>
 <div className="indicator">
 <br/>
 <br/>

 
 </div>
 </div>
 </div>
 </div>

 <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 justify-items-center gap-4 -mt-20 sm:-mt-24 text-center text-sm sm:text-base md:text-lg font-bold px-4">
 <div className="bg-[#fcffcc] grid h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 place-items-center rounded-full shadow-xl">Niñas <br/> 96 </div>
 <div className="bg-[#d5ffbb] grid h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 place-items-center rounded-full shadow-xl">Niños <br/> 89 </div>
 <div className="bg-[#badaff] grid h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 place-items-center rounded-full shadow-xl">Madres <br/> 80 </div>
 <div className="bg-[#ffb0da] grid h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 place-items-center rounded-full shadow-xl">Padres <br/> 11 </div>
 <div className="bg-[#ffb0fe] grid h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 place-items-center rounded-full shadow-xl">Cuidadores <br/> 6 </div>
 <div className="bg-[#ffd7b0] grid h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 place-items-center rounded-full shadow-xl">Lideres locales <br/> 45 </div>
 </div>

<br/>

	</section>
	);
} */


	//Código para la página de únete con el diseño de canva
	// components/SeccionUnete.jsx


import Image from "next/image";
import Link from "next/link";
import { Heart, ChevronRight } from "lucide-react";

function IconoDosPersonas() {
  return (
    <svg
      viewBox="0 0 100 100"
      width="80"
      height="80"
      fill="none"
      stroke="#dc2626"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Dos personas"
    >
      <circle cx="34" cy="28" r="12" />
      <circle cx="66" cy="28" r="12" />
      <path d="M12 82V61c0-13 9-21 22-21s22 8 22 21v21" />
      <path d="M44 82V61c0-13 9-21 22-21s22 8 22 21v21" />
    </svg>
  );
}


//creanado mi array de objetos para las tarjetas de la sección de únete
const tarjetas = [
  {
    titulo: "Programa de servicio social",
    icono: <IconoDosPersonas />,
    etiqueta: "Sé voluntario",
    descripcion: "Regala tu tiempo y tus ganas de ayudar.",
    boton: "Quiero participar",
    //###################################################################################
    href: "/formularioVoluntariado",  //enlace de la pagina de voluntarios PENDIENTE
    //##################################################################################
  },
  {
    titulo: "Socios juntos por la niñez",
    icono: (
      <Heart
        size={72}
        //Forma del corazon con relleno rojo y borde rojo
        strokeWidth={1.5}
        className="fill-red-600 text-red-600"
      />
    ),
    etiqueta: "Únete",
    descripcion: "Cada aporte puede convertirse en una nueva oportunidad.",
    boton: "Rellena el formulario",
    href: "https://forms.office.com/pages/responsepage.aspx?id=kHIaIXAsNku4AdU6dQuW7jKFyxwlnL5MsAnSuOp8y-JUQ1RYUUNXWVRCUEtBTkZYUjVVQjM3T09GRy4u&route=shorturl",
    nuevaPestaña: true,
   
  },
];

/* Botón reutilizable  con plantilla  de daisyUI +  Tailwind */
function BotonReutilizable({ href, children, className = "", nuevaPestaña = false }) {
  return (
    <Link
      href={href}
      className={`btn rounded-full border-none bg-[#364A9A] text-white shadow-[4px_6px_8px_rgba(0,0,0,0.3)] hover:bg-[#2b3d80] ${className}`}
      target={nuevaPestaña ? "_blank" : undefined}
      >
      {children}
    </Link>
  );
}

function Tarjeta({ titulo, icono, etiqueta, descripcion, boton, href,nuevaPestaña = false }) {

  return (
    <article className="flex flex-col items-center rounded-2xl bg-white px-6 py-8 text-center shadow-[0_8px_20px_rgba(0,0,0,0.2)]">
      <h3 className="mb-3 max-w-[12rem] text-lg font-bold leading-tight text-black">
        {titulo}
      </h3>
      {icono}
      <p className="mt-3 text-base text-black">{etiqueta}</p>
      <p className="mb-5 mt-1 max-w-[20rem] text-[14px] text-gray-500">
        {descripcion}
      </p>
      <BotonReutilizable href={href} nuevaPestaña={nuevaPestaña} className="btn-sm px-5 text-[11px] font-bold">
        {boton} <ChevronRight size={20} />
      </BotonReutilizable>
    </article>
  );
}

export default function SeccionUnete() {
  return (
    <div className="bg-[#f9f9f8]">
      {/* Móvil: morado liso. Desktop: morado 64% + amarillo 36% */}
      <section className="bg-[#A3509E] px-6 pb-40 pt-12 md:bg-[linear-gradient(to_right,#A3509E_64%,#F5EB3F_64%)] md:pb-44">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[1fr_1.7fr]">
          {/* Texto + botón */}
          <div className="flex flex-col items-center text-center">
            <h2 className="mb-5 max-w-[14rem] text-2xl font-bold leading-tight text-white">
              Únete a la transformación de la niñez salvadoreña
            </h2>
            <BotonReutilizable href="https://forms.cloud.microsoft/pages/responsepage.aspx?id=kHIaIXAsNku4AdU6dQuW7jKFyxwlnL5MsAnSuOp8y-JUQ1RYUUNXWVRCUEtBTkZYUjVVQjM3T09GRy4u&route=shorturl" nuevaPestaña={true} className="px-8 text-lg font-bold">
              <Heart size={16} />
              <span >Únete</span>
              <ChevronRight size={18} />
            </BotonReutilizable>
          </div>

          {/* Ubicación fotografía*/}
          <div className="relative mt-6 aspect-[1.75/1] w-full overflow-hidden rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.35)]">
            <Image
              src="/portadas/unete.jpg"
              alt="Niños y adolescentes sonriendo en un marco de fotos"
              fill
              //ancho y alto de la imagen segun el tamaño de la pantalla 
              sizes="(min-width: 768px) 60vw, 100vw"
              loading="eager"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Tarjetas sobrepuestas*/}
      <section className="px-14 pb-14">
        <div className="relative z-10 mx-auto -mt-32 grid max-w-3xl gap-6 md:grid-cols-2 md:gap-8">
          {tarjetas.map((tarjeta) => (
            <Tarjeta key={tarjeta.titulo} {...tarjeta} />
          ))}
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-6 py-10 pt-0 text-center ">
          <h2 className="mb-5 text-2xl font-bold italic text-black underline">
            Tu ayuda puede cambiar una historia.
           </h2> 
           </div>
      </section>
    </div>
  
  );

  
}
