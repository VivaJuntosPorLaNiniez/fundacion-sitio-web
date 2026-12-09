import Image from "next/image";

const areas = [
  {
    titulo: "Protegemos a la niñez y adolescencia en situación de vulnerabilidad",
    descripcion:
      "Acompañamos a niñas, niños y adolescentes para que crezcan en entornos seguros, protegidos y con oportunidades para desarrollar todo su potencial. Implementamos programas de prevención, protección y restitución de derechos dirigidos a quienes enfrentan situaciones de riesgo social, familiar o comunitario.",
    imagen: "/recursos/impacto1.jpg",
    textoAlternativo: "Niña y niño participan en una actividad de lectura",
  },
  {
    titulo: "Fortalecemos familias y comunidades para transformar vidas",
    descripcion:
      "Creemos que la protección de la niñez es una responsabilidad compartida. Por eso brindamos acompañamiento psicosocial, orientación familiar y apoyo especializado a familias y comunidades, promoviendo relaciones saludables y entornos protectores que favorezcan el bienestar integral de la niñez.",
    imagen: "/recursos/impacto2.jpg",
    textoAlternativo: "Familias participan en un taller de formación",
  },
  {
    titulo:
      "Desarrollamos capacidades de líderes y organizaciones para multiplicar el impacto",
    descripcion:
      "Fortalecemos las capacidades de líderes y organizaciones mediante procesos de formación y acompañamiento, para que impulsen acciones de protección de derechos y amplíen su impacto positivo en las comunidades.",
    imagen: "/recursos/impacto3.jpg",
    textoAlternativo:
      "Líderes comunitarias participan en una actividad de formación",
  },
  {
    titulo:
      "Movilizamos alianzas para construir comunidades más justas y sostenibles",
    descripcion:
      "Promovemos la participación ciudadana y la colaboración entre sociedad civil, sector privado, iglesias e instituciones públicas para impulsar iniciativas que protejan los derechos de la niñez, fortalezcan el tejido social y contribuyan al desarrollo sostenible de las comunidades, incluyendo acciones de cuidado ambiental.",
    imagen: "/recursos/impacto4.jpg",
    textoAlternativo: "Niñas y niños participan en una actividad comunitaria",
  },
];

export default function AreasTrabajo() {
  return (
    <section className="areas-trabajo" aria-label="Áreas de trabajo">
      <div
        className="areas-trabajo__marco areas-trabajo__marco--superior"
        aria-hidden="true"
      />
      {areas.map((area, index) => (
        <div key={area.titulo}>
          <article
            className={`areas-trabajo__fila ${
              index % 2 === 1 ? "areas-trabajo__fila--invertida" : ""
            }`}
          >
            <div className="areas-trabajo__contenido">
              <h2>
                {area.titulo}
              </h2>
              <p>{area.descripcion}</p>
            </div>
            <div className="areas-trabajo__imagen">
              <Image
                src={area.imagen}
                alt={area.textoAlternativo}
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
          </article>
          {index < areas.length - 1 && (
            <div className="areas-trabajo__divisor" aria-hidden="true" />
          )}
        </div>
      ))}
      <div
        className="areas-trabajo__marco areas-trabajo__marco--inferior"
        aria-hidden="true"
      />
    </section>
  );
}
