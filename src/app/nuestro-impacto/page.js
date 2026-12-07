import MarcoArriba from '@/components/ui/MarcoArriba';
import MarcoAbajo from '@/components/ui/MarcoAbajo';
import Lista from '@/components/testimonios/Lista';
import MiniPortada from '@/components/ui/MiniPortada';
import MapaSalvador from '@/components/home/MapaSalvador';
import ComoGeneramosCambio from '@/components/nuestro-impacto/ComoGeneramosCambio';
import { testimonios } from '@/data/testimonios';

export default function NuestroImpactoPage() {
	return (
		<>
		<MiniPortada
			imageSrc="/portadas/impacto.png"
			imageAlt="Imagen de portada de la sección Nuestro Impacto"
			title="Nuestro Impacto"
			description="Contribuimos al desarrollo territorial a través de programas y proyectos que promueven derechos, participación y sostenibilidad."
		/>
		<MarcoArriba/>
		<ComoGeneramosCambio />
		<section className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
			<div id="testimonios">
				<div className="bg-white rounded-xl shadow p-6">
					<div className="flex items-center justify-between">
						<h2 className="text-xl md:text-2xl font-bold text-[#2c439c]">Nuestros Testimonios</h2>
					</div>
					<p className="mt-2 text-sm text-slate-500">
						Lee algunos de los testimonios de las personas que han sido beneficiadas por nuestros programas
					</p>
					<div className="mt-4">
						<Lista testimonios={testimonios} />
					</div>
				</div>
			</div>
		</section>

		{/* Sección del Mapa de El Salvador */}
      <div className="px-4 sm:px-10 md:px-10 lg:px-20 mb-20 mt-20">
        <MapaSalvador/>
      </div>
		<MarcoAbajo/>
		</>
	);
}