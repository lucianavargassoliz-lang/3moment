"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ENLACES } from "./enlaces";
import SelectorTema from "./selectortema";

export default function MenuDesplegable() {
  const [abierto, setAbierto] = useState(true);
  const ruta = usePathname();

  return (
    <aside className="menu" data-abierto={abierto} aria-label="Menú lateral">
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-controls="menu-lista"
      >
        <span className="menu-etiqueta">Menú</span>
        <span aria-hidden="true">{abierto ? "‹" : "›"}</span>
      </button>

      <ul id="menu-lista" className="menu-lista">
        {ENLACES.map((e) => (
          <li key={e.href}>
            <Link
              href={e.href}
              aria-current={ruta === e.href ? "page" : undefined}
            >
              {e.texto}
            </Link>
          </li>
        ))}
      </ul>

      <div className="menu-pie">
        <div className="ecualizador" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="menu-pie-fila">
          <span>Ambient Live</span>
          <SelectorTema />
        </div>
      </div>
    </aside>
  );
}