'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import MarcoAbajo from '@/components/ui/MarcoAbajo';
import { testimonios } from '@/data/testimonios';

function TestimonioContenido() {
	const searchParams = useSearchParams();
	const id = searchParams.get('id');
	const indexActual = testimonios.findIndex((item) => item.id === id);
	const testimonio = indexActual >= 0 ? testimonios[indexActual] : null;
	const numeroHistoria = indexActual + 1;
	const otrasHistorias = testimonios.filter((item) => item.id !== id);

	if (!testimonio) {
		return (
			<div className="min-h-[60vh] bg-[#f2f1ec] px-4 py-16">
				<div className="mx-auto max-w-2xl rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600 shadow-sm">
					<p className="text-base">
						{id
							? 'No encontramos esa historia o testimonio.'
							: 'Selecciona una historia para conocer su testimonio completo.'}
					</p>
					<Link
						href="/nuestro-impacto"
						className="btn mt-5 rounded-2xl border-0 bg-[#2c439c] text-white hover:bg-[#1a2f7a]"
					>
						Volver a Nuestro Impacto
					</Link>
				</div>
				<div className="mt-12">
					<MarcoAbajo />
				</div>
			</div>
		);
	}

	const parrafosHistoria = (testimonio.historia || '')
		.split('\n')
		.map((linea) => linea.trim())
		.filter(Boolean);

	return (
		<div className="bg-[#f2f1ec]">
			{/* Foto principal */}
			<section className="relative h-72 w-full overflow-hidden bg-slate-800 sm:h-96 md:h-[28rem]">
				<img
					src={testimonio.img_portada}
					alt={testimonio.nombre}
					className="h-full w-full object-cover object-center"
				/>
				<div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/25" />

				<div className="absolute top-10 left-4 z-10 sm:top-12 sm:left-8">
					<Link
						href="/nuestro-impacto#testimonios"
						className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-4 py-2 text-xs font-medium text-white backdrop-blur transition hover:bg-[#2c439c] sm:text-sm"
					>
						<ArrowLeft size={16} />
						Volver a historias
					</Link>
				</div>
			</section>

			{/* Hoja de cuaderno rasgada superpuesta sobre la foto */}
			<section className="testimonio-hoja-wrapper">
				<div className="testimonio-hoja-rasgada" aria-hidden="true" />

				<article className="testimonio-hoja-cuerpo">
					<div className="testimonio-hoja-perforaciones" aria-hidden="true">
						{[0, 1, 2].map((hole) => (
							<span key={hole} className="testimonio-hoja-agujero" />
						))}
					</div>

					<div className="flex flex-wrap items-center gap-3 sm:gap-5">
						<div className="testimonio-numero-circulado">
							<span>{numeroHistoria}</span>
						</div>
						<h1 className="flex-1 text-xl font-bold leading-snug text-neutral-900 sm:text-2xl md:text-3xl">
							{testimonio.nombre}
						</h1>
					</div>

					<div className="mt-6 space-y-5 text-sm leading-7 text-neutral-800 sm:text-base sm:leading-8">
						<p>{testimonio.descripcion}</p>

						<div>
							<h2 className="font-bold text-neutral-900">Historia de impacto</h2>
							<div className="mt-3 space-y-4">
								{parrafosHistoria.map((parrafo, idx) => (
									<p key={idx}>{parrafo}</p>
								))}
							</div>
						</div>
					</div>
				</article>
			</section>

			{/* Sugerencias de otras historias */}
			{otrasHistorias.length > 0 ? (
				<section className="mx-auto mt-14 max-w-4xl px-4 pb-8 sm:mt-16 sm:px-6">
					<h2 className="text-xl font-bold text-[#2c439c] sm:text-2xl">
						Otras historias que te pueden interesar
					</h2>

					<div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
						{otrasHistorias.map((otra) => (
							<Link
								key={otra.id}
								href={`/nuestro-impacto/testimonio?id=${otra.id}`}
								className="group testimonio-sugerencia-card"
							>
								<div className="h-24 w-24 shrink-0 overflow-hidden rounded-full bg-slate-200 shadow-sm sm:h-28 sm:w-28">
									<img
										src={otra.img_portada}
										alt={otra.nombre}
										className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
									/>
								</div>

								<div className="min-w-0">
									<h3 className="text-sm font-bold leading-snug text-neutral-900 underline decoration-neutral-800 underline-offset-2 sm:text-base">
										{otra.nombre}
									</h3>
									<p className="mt-2 line-clamp-3 text-xs leading-relaxed text-neutral-800 sm:text-sm">
										{otra.descripcion}
									</p>
								</div>
							</Link>
						))}
					</div>
				</section>
			) : null}

			<MarcoAbajo />
		</div>
	);
}

export default function TestimonioPage() {
	return (
		<Suspense
			fallback={
				<div className="min-h-[60vh] bg-[#f2f1ec] px-4 py-16 text-center text-slate-600">
					Cargando historia...
				</div>
			}
		>
			<TestimonioContenido />
		</Suspense>
	);
}
