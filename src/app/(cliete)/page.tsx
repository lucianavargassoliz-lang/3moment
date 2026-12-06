const NOVEDADES = [
  { id: 1, nombre: "Guitarra Eléctrica", precio: "Bs. 1.800", imagen: "/img/guitarra-electrica.png" },
  { id: 2, nombre: "Charango Artesanal", precio: "Bs. 950", imagen: "/img/charango.png" },
  { id: 3, nombre: "Sintetizador Analógico", precio: "Bs. 2.500", imagen: "/img/sintetizador.png" },
];

// Barras de la onda de audio (decorativa, sin audio real todavía)
const BARRAS = Array.from({ length: 34 }, (_, i) =>
  Math.round(20 + 70 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.25)))
);

function Onda() {
  return (
    <svg className="onda" viewBox="0 0 136 40" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="grad-onda" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#4fd0ff" />
          <stop offset="1" stopColor="#e8479a" />
        </linearGradient>
      </defs>
      {BARRAS.map((h, i) => {
        const alto = (h / 100) * 36;
        return (
          <rect
            key={i}
            x={i * 4}
            y={20 - alto / 2}
            width="2.4"
            height={alto}
            rx="1.2"
            fill="url(#grad-onda)"
          />
        );
      })}
    </svg>
  );
}

export default function InicioPage() {
  return (
    <>
      <p className="bienvenida">
        ¡Bienvenido a MELODÍA! Tu estudio musical digital, tienda y lab
        todo-en-uno. Explora, crea y escucha con nosotros.
      </p>

      <section aria-labelledby="novedades">
        <h2 id="novedades" className="titulo-seccion">
          Novedades destacadas
        </h2>

        <div className="rejilla">
          {NOVEDADES.map((p) => (
            <article key={p.id} className="tarjeta">
              <h3>{p.nombre}</h3>
              <p className="precio">{p.precio}</p>

              <div className="tarjeta-imagen">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.imagen} alt={p.nombre} />
              </div>

              <div className="tarjeta-pie">
                <button
                  type="button"
                  className="reproducir"
                  aria-label={`Escuchar ${p.nombre}`}
                >
                  ▶
                </button>
                <Onda />
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}