"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useCarrito } from "./carrito";
import { formatearPrecio } from "@/lib/formato";

export default function PanelCarrito() {
  const {
    items,
    total,
    cantidadTotal,
    abierto,
    cerrar,
    cambiarCantidad,
    quitar,
    vaciar,
  } = useCarrito();
  const botonCerrar = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
    };
    document.addEventListener("keydown", alTecla);
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    botonCerrar.current?.focus();
    return () => {
      document.removeEventListener("keydown", alTecla);
      document.body.style.overflow = previo;
    };
  }, [abierto, cerrar]);

  if (!abierto) return null;

  return (
    <>
      <div className="carrito-capa" onClick={cerrar} aria-hidden="true" />
      <aside
        className="carrito"
        role="dialog"
        aria-modal="true"
        aria-labelledby="carrito-titulo"
      >
        <div className="carrito-cabecera">
          <h2 id="carrito-titulo">Tu carrito ({cantidadTotal})</h2>
          <button
            ref={botonCerrar}
            type="button"
            className="carrito-cerrar"
            onClick={cerrar}
            aria-label="Cerrar carrito"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="carrito-vacio">
            <p>Tu carrito está vacío.</p>
            <Link href="/catalogo" className="boton" onClick={cerrar}>
              Ver el catálogo
            </Link>
          </div>
        ) : (
          <>
            <ul className="carrito-lista">
              {items.map((i) => (
                <li key={i.id} className="carrito-item">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.imagen} alt="" />
                  <div>
                    <div className="carrito-item-fila">
                      <p className="carrito-item-nombre">{i.nombre}</p>
                      <button
                        type="button"
                        className="carrito-quitar"
                        onClick={() => quitar(i.id)}
                        aria-label={`Quitar ${i.nombre} del carrito`}
                      >
                        ✕
                      </button>
                    </div>
                    <p className="carrito-item-precio">
                      {formatearPrecio(i.precio)} c/u
                    </p>
                    <div className="carrito-controles">
                      <button
                        type="button"
                        onClick={() => cambiarCantidad(i.id, -1)}
                        aria-label={`Una unidad menos de ${i.nombre}`}
                      >
                        −
                      </button>
                      <span aria-label={`${i.cantidad} unidades`}>{i.cantidad}</span>
                      <button
                        type="button"
                        onClick={() => cambiarCantidad(i.id, 1)}
                        aria-label={`Una unidad más de ${i.nombre}`}
                      >
                        +
                      </button>
                      <span className="carrito-subtotal">
                        {formatearPrecio(i.precio * i.cantidad)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="carrito-pie">
              <p className="carrito-total">
                <span>Total</span>
                <span>{formatearPrecio(total)}</span>
              </p>
              <button type="button" className="boton" disabled>
                Finalizar compra (próximamente)
              </button>
              <button type="button" className="carrito-vaciar" onClick={vaciar}>
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}