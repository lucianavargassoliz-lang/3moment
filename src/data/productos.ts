export type Categoria = "Cuerdas" | "Teclados" | "Viento" | "Percusión";

export type Producto = {
  id: string;
  nombre: string;
  categoria: Categoria;
  precio: number; // en bolivianos
  imagen: string; // en public/img
  audio: string; // en public/audio
  descripcion: string;
  caracteristicas: string[];
};

export const CATEGORIAS: Categoria[] = ["Cuerdas", "Teclados", "Viento", "Percusión"];

// Datos de ejemplo: cámbialos por los tuyos.
export const PRODUCTOS: Producto[] = [
  {
    id: "guitarra-electrica",
    nombre: "Guitarra Eléctrica",
    categoria: "Cuerdas",
    precio: 1800,
    imagen: "/img/guitarra-electrica.png",
    audio: "/audio/guitarra-electrica.mp3",
    descripcion: "Sonido brillante y con mordiente, para rock y blues.",
    caracteristicas: ["6 cuerdas, cuerpo tipo Stratocaster", "3 pastillas single coil", "Mástil de arce"],
  },
  {
    id: "charango-artesanal",
    nombre: "Charango Artesanal",
    categoria: "Cuerdas",
    precio: 950,
    imagen: "/img/charango.png",
    audio: "/audio/charango.mp3",
    descripcion: "El sonido agudo y alegre de los Andes.",
    caracteristicas: ["10 cuerdas en 5 órdenes", "Caja de madera tallada a mano", "Afinación andina tradicional"],
  },
  {
    id: "sintetizador-analogico",
    nombre: "Sintetizador Analógico",
    categoria: "Teclados",
    precio: 2500,
    imagen: "/img/sintetizador.png",
    audio: "/audio/sintetizador.mp3",
    descripcion: "Graves profundos y texturas para crear tus propios sonidos.",
    caracteristicas: ["Osciladores analógicos", "Teclado de 37 teclas", "Salida MIDI y de audio"],
  },
  {
    id: "piano-digital",
    nombre: "Piano Digital 88",
    categoria: "Teclados",
    precio: 4200,
    imagen: "/img/piano-digital.png",
    audio: "/audio/piano-digital.mp3",
    descripcion: "Tacto de piano real para estudiar y tocar en casa.",
    caracteristicas: ["88 teclas con peso", "Pedal de sustain incluido", "Salida USB y auriculares"],
  },
  {
    id: "zampona",
    nombre: "Zampoña Sikus",
    categoria: "Viento",
    precio: 320,
    imagen: "/img/zampona.png",
    audio: "/audio/zampona.mp3",
    descripcion: "Un soplo suave y aireado, típico de la música andina.",
    caracteristicas: ["Doble hilera de tubos", "Caña seleccionada", "Afinación en sol"],
  },
  {
    id: "cajon",
    nombre: "Cajón Percusivo",
    categoria: "Percusión",
    precio: 480,
    imagen: "/img/cajon.png",
    audio: "/audio/cajon.mp3",
    descripcion: "Graves profundos y chasquidos secos para acompañar.",
    caracteristicas: ["Caja de madera", "Tapa frontal delgada", "Sonido de bajo y de chasquido"],
  },
];