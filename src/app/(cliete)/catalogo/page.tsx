import type { Metadata } from "next";
import Catalogo from "@/components/cliente/catalogo";

export const metadata: Metadata = { title: "Catálogo | MELODÍA" };

export default function CatalogoPage() {
  return (
    <>
      <h1 className="titulo-pagina">Catálogo</h1>
      <p className="subtitulo-pagina">
        Escucha cada instrumento, mira sus características y agrégalo a tu
        carrito.
      </p>
      <Catalogo />
    </>
  );
}