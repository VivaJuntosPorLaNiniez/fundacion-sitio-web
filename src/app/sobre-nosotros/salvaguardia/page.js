import MiniPortada from "@/components/ui/MiniPortada";

export default function SalvaguardiaPage() {
	return (
    <section className="px-4 sm:px-6 py-8 sm:py-12">

      <div className="carousel w-full">
  <div id="slide4" className="carousel-item relative w-full h-48 md:h-96 lg:h-130">
    <img
      alt="Banner Salvaguardia"
      src="/slider/banner-salvaguardia.jpg"
      className="w-full h-full object-cover object-[center_90%]"
    />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
    </div>
  </div>
</div>

<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2 mt-8 font-poppins">
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#000000] mb-6">
    Salvaguardia de la Niñez
  </h2>

  <h6 className="text-lg sm:text-xl font-bold text-[#000000] mb-2">
    Nuestro compromiso
  </h6>

  <p className="text-base sm:text-lg leading-relaxed text-justify text-[#000000]">
    En Fundación Viva estamos comprometidos con la protección, seguridad y bienestar de las niñas, 
    niños y adolescentes. Promovemos entornos seguros y libres de cualquier forma de violencia, abuso, 
    explotación o negligencia, reduciendo los riesgos asociados a nuestras intervenciones y garantizando 
    el respeto de sus derechos en todas nuestras acciones.
  </p>

<br /><br />

<div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-poppins text-[#000000]">
	{/* CARD 1: Superior izquierda */}
	<div className="relative rounded-2xl bg-[#B8BED9] p-6 sm:p-8 min-h-65 shadow-[0_8px_20px_rgba(0,0,0,0.14)]">
		{/* Ícono flotando arriba a la derecha */}
		<div className="absolute -top-4 -right-3 z-10 w-14 h-14 rounded-xl bg-[#F7E84A] border-2 border-black shadow-md flex items-center justify-center rotate-12">
			<span className="text-3xl font-black text-black">!</span>
		</div>

		<p className="text-sm sm:text-base font-bold text-left mb-3">
			Informamos
		</p>

		<p className="text-sm sm:text-base leading-relaxed text-justify">
			☻ Damos a conocer a las niñas, niños, adolescentes y sus familias sus derechos de participación, protección y los mecanismos disponibles para reportar cualquier situación que vulnere su bienestar. 
      <br /><br />
      ☻ Compartimos nuestra Política de Salvaguardia y Protección de la Niñez y adolescencia con todo el personal, personas voluntarias, consultoras, donantes, socios implementadores y demás actores vinculados a nuestros programas. 
      <br /><br />
      ☻ Solicitamos el consentimiento informado de madres, padres, cuidadores o representantes legales para la participación de niñas, niños y adolescentes en las actividades desarrolladas por la Fundación.
		</p>
	</div>

	{/* CARD 2: Superior derecha */}
	<div className="relative rounded-2xl bg-[#E52D27] p-6 sm:p-8 min-h-65 shadow-[0_8px_20px_rgba(0,0,0,0.14)]">
		{/* Señal de prohibido flotando arriba a la derecha */}
		<div className="absolute -top-4 -right-3 z-10 w-16 h-14 rounded-xl bg-white border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center">
			<div className="w-9 h-9 rounded-full border-4 border-[#D62828] relative flex items-center justify-center">
				<div className="w-full h-1 bg-[#D62828] -rotate-45" />
			</div>
		</div>

		<p className="text-sm sm:text-base font-bold text-left mb-3">
			Prevenimos
		</p>

		<p className="text-sm sm:text-base leading-relaxed text-justify">
			☻  Realizamos análisis periódicos de riesgos de salvaguardia y establecemos medidas para prevenir y mitigar posibles situaciones de vulneración. 
      <br /><br />
      ☻ Aplicamos procesos de selección rigurosos para personal, consultores y voluntariado, incluyendo la presentación de antecedentes penales, solvencia policial y la formación básica obligatoria en salvaguardia y protección de la niñez. 
      <br /><br />
      ☻ Promovemos una cultura organizacional basada en el respeto, la inclusión, la transparencia y la rendición de cuentas.
		</p>
	</div>

	{/* CARD 3: Inferior */}
	<div className="md:col-span-2 relative rounded-2xl bg-[#82C341] p-6 sm:p-8 min-h-42.5 shadow-[0_8px_20px_rgba(0,0,0,0.14)] flex flex-col md:flex-row items-center justify-between gap-6">
		<div className="flex-1 w-full">
			<p className="text-sm sm:text-base font-bold text-left mb-3">
				Actuamos
			</p>
			<p className="text-sm sm:text-base leading-relaxed text-justify">
				☻  Activamos oportunamente los mecanismos de reporte, seguimiento y respuesta ante cualquier incidente o sospecha relacionada con la salvaguardia.  
      <br />
      ☻ Damos seguimiento a las acciones requeridas para proteger a la persona afectada y reducir el impacto de cualquier situación identificada. 
      <br />
      ☻ Colaboramos con las autoridades competentes cuando las circunstancias lo requieran, siempre priorizando el interés superior de la niñez.
			</p>
		</div>

		<div className="w-40 h-36 shrink-0 flex items-center justify-center">
			<span className="text-xs text-center font-semibold">
				<img
				src="/recursos/tarjeta-imagen.png"
				alt="Bienestar de la niñez"
				className="w-full h-full object-contain"
			/> 
			</span>
		</div>
	</div>
</div>

</div>

    </section>
	);
}
