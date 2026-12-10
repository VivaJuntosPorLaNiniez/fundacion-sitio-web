export default function HistoriaPage() {
	return (
		<section className="px-4 sm:px-6 py-8 sm:py-12">

<div className="carousel w-full">
  <div id="slide4" className="carousel-item relative w-full h-48 md:h-96 lg:h-130">
    <img
      alt="Banner Historia"
      src="/slider/banner-historia.jpg"
      className="w-full h-full object-cover object-center"
    />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
    </div>
  </div>
</div>


<div className="relative mx-auto my-14 max-w-3xl px-8 sm:px-16">
  {/* Recorte de fondo izquierdo principal (cartulina kraft grande con cinta) */}
  <div
    aria-hidden="true"
    className="pointer-events-none hidden sm:block absolute -left-8 top-12 z-0 h-72 w-52 -rotate-12 rounded-xs bg-[#d8b48a] shadow-md"
    style={{
      backgroundImage:
        "radial-gradient(rgba(120, 80, 40, 0.14) 1px, transparent 0)",
      backgroundSize: "12px 12px",
    }}
  >
    {/* Cinta adhesiva */}
    <span className="absolute -top-3 left-7 h-7 w-22 -rotate-35 bg-[#f5ebd6]/85 shadow-xs backdrop-blur-[1px]" />
  </div>

  {/* Postal antigua derecha principal (más grande y saliendo a la derecha) */}
  <div
    aria-hidden="true"
    className="pointer-events-none hidden sm:flex absolute -right-10 bottom-14 z-0 h-72 w-56 rotate-6 flex-col justify-between rounded-xs border-2 border-[#b59f7e] bg-[#efe1c2] p-4 shadow-md"
  >
    {/* Matasellos circular */}
    <svg
      viewBox="0 0 100 60"
      className="ml-auto h-16 w-28 text-[#7a6852]/75"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="30" cy="30" r="20" />
      <circle cx="30" cy="30" r="14" strokeDasharray="3 2" />
      <path d="M52 22 Q65 18 78 22 T98 22" />
      <path d="M52 30 Q65 26 78 30 T98 30" />
      <path d="M52 38 Q65 34 78 38 T98 38" />
    </svg>
    <div className="space-y-2 opacity-45">
      <div className="h-0.5 w-full bg-[#7a6852]" />
      <div className="h-0.5 w-4/5 bg-[#7a6852]" />
      <div className="h-0.5 w-3/5 bg-[#7a6852]" />
    </div>
  </div>

  {/* Recorte extra inferior derecho */}
  <div
    aria-hidden="true"
    className="pointer-events-none hidden sm:block absolute -right-6 bottom-2 z-0 h-48 w-44 rotate-12 rounded-xs bg-[#cbb486] shadow-sm"
  />

  {/* Hoja central de pergamino */}
  <article
    className="relative z-10 rounded-xs border border-[#d6c39c] bg-[#f8f0d8] px-8 py-10 text-[#2e261d] shadow-lg sm:px-16 sm:py-14"
    style={{
      backgroundImage: `
        radial-gradient(circle at 20% 20%, rgba(210, 180, 130, 0.18), transparent 60%),
        radial-gradient(circle at 80% 80%, rgba(190, 155, 100, 0.2), transparent 60%)
      `,
    }}
  >
    {/* Contenido de texto */}
    <div className="relative z-10 space-y-4 pb-8">
      <h2 className="font-poppins text-3xl font-bold text-[#3b2d1f] sm:text-4xl">
        Nuestra Historia
      </h2>
      <p className="font-popins text-base leading-relaxed text-justify text-[#423527] sm:text-lg">
        Nuestra historia comenzó con una idea sencilla pero poderosa: cuando
        comunidades, familias y organizaciones trabajan juntas, la vida de la
        niñez puede transformarse.
        <br />
        <br />
        Desde el año 2010, trabajamos para que niños, niñas y adolescentes que
        enfrentan situaciones de vulnerabilidad encuentren protección,
        oportunidades y esperanza para construir su futuro.
        <br />
        <br />
        Durante más de una década hemos fortalecido comunidades, formado líderes,
        acompañado familias y desarrollando programas que promueven los derechos
        de la niñez y la adolescencia. Lo hacemos a través de alianzas
        estratégicas con instituciones públicas, organizaciones sociales,
        iglesias y actores comprometidos con el bienestar de las nuevas
        generaciones.
        <br />
        <br />
        <strong className="font-bold text-[#3b2d1f]">
          Nuestro propósito sigue siendo el mismo: transformar la vulnerabilidad
          en oportunidades y construir comunidades donde cada niño y niña pueda
          desarrollarse plenamente.
        </strong>
      </p>
    </div>

    {/* Sello de lacre rojo */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-5 -right-4 z-20 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-[#c92a37] via-[#9e1924] to-[#6e0d15] shadow-md ring-4 ring-[#8f1620]/70 sm:h-24 sm:w-24"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#f87171]/35 shadow-inner sm:h-16 sm:w-16">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 text-[#fca5a5]/85 sm:h-8 sm:w-8"
          fill="currentColor"
        >
          <path d="M12 2L14.8 8.8L22 9.5L16.5 14.2L18.2 21.3L12 17.5L5.8 21.3L7.5 14.2L2 9.5L9.2 8.8L12 2Z" />
        </svg>
      </div>
    </div>
  </article>
</div>

    </section>
	);
}
