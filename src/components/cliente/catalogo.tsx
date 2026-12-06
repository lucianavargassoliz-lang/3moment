"use client";

import { useState } from "react";
import { CATEGORIAS, PRODUCTOS } from "@/data/productos";
import TarjetaProducto from "./tarjetaproducto";

type Filtro = "Todos" | (typeof CATEGORIAS)[number];

export default function Catalogo() {
  const [filtro, setFiltro] = useState<Filtro>("Todos");

  const lista =
    filtro === "Todos"
      ? PRODUCTOS
      : PRODUCTOS.filter((p) => p.categoria === filtro);

  return (
    <>
      <div className="filtros" role="group" aria-label="Filtrar por categoría">
        {(["Todos", ...CATEGORIAS] as Filtro[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFiltro(c)}
            aria-pressed={filtro === c}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="catalogo-rejilla">
        {lista.map((p) => (
          <TarjetaProducto key={p.id} producto={p} />
        ))}
      </div>
    </>
  );
}