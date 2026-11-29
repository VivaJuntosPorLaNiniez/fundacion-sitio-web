export const testimonios = [
	{
		id: 'niñez-protegida',
		nombre: 'Niñez empoderada y protegida',
		descripcion:
			'Fortalecemos las capacidades de niñas, niños y adolescentes para que conozcan sus derechos, desarrollen habilidades para la vida y se conviertan agentes de cambio dentro de sus comunidades.',
		objetivo:
			'Contribuir al bienestar de la niñez y adolescencia mediante acciones participativas que promuevan sus derechos.',
		img_portada: '/portadas/historia1.jpg',
		terminado: false,
		informacionEjemplo: true,
		objetivosespecificos: [
			{ descripcion: '.' },
			{ descripcion: '.' },
			{descripcion: '.' },
		],
	},
	{
		id: 'familias-fortalecidas',
		nombre: 'Familias fortalecidas para construir mejores oportunidades',
		descripcion:
			'Acompañamos a familias mediante procesos de formación, fortalecimiento de capacidades y acceso a oportunidades que contribuyen a mejorar su bienestar y resilencia.',
	
		img_portada: '/portadas/historia2.jpg',
		terminado: false,
		informacionEjemplo: true,
		objetivosespecificos: [
			'Facilitar espacios de participación y expresión para niñas, niños y adolescentes.',
			'Promover la colaboración entre familias, comunidades e instituciones.',
		].map((descripcion) => ({ descripcion })),
	},
	{
		id: 'derecho-identidad',
		nombre: 'Derechos que abren puertas al futuro',
		descripcion:
			'Promovemos el acceso a la identidad legal como un paso fundamental para que niñas, niños y adolescentes puedan ejercer plenamente sus derechos y acceder a servicios esenciales.',
		objetivo:
			'Contribuir al desarrollo de las familias mediante iniciativas sociales y económicas sostenibles.',
		img_portada: '/portadas/historia3.jpg',
		terminado: false,
		informacionEjemplo: true,
		objetivosespecificos: [
			'Fortalecer las capacidades y oportunidades de las familias.',
			'Promover iniciativas que aporten a medios de vida sostenibles.',
		].map((descripcion) => ({ descripcion })),
	},
];
