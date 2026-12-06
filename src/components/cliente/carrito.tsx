"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Producto } from "@/data/productos";

export type ItemCarrito = {
  id: string;
  nombre: string;
  precio: number;
  imagen: string;
  cantidad: number;
};

type ContextoCarrito = {
  items: ItemCarrito[];
  cantidadTotal: number;
  total: number;
  abierto: boolean;
  abrir: () => void;
  cerrar: () => void;
  agregar: (p: Producto) => void;
  cambiarCantidad: (id: string, delta: number) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
};

const Contexto = createContext<ContextoCarrito | null>(null);
const CLAVE = "carrito";
const MAX_POR_PRODUCTO = 99;

export function CarritoProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [listo, setListo] = useState(false);
  const [abierto, setAbierto] = useState(false);

  // Cargar el carrito guardado
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) {
        const datos = JSON.parse(guardado);
        if (Array.isArray(datos)) setItems(datos);
      }
    } catch {}
    setListo(true);
  }, []);

  // Guardar cada cambio
  useEffect(() => {
    if (!listo) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(items));
    } catch {}
  }, [items, listo]);

  const abrir = useCallback(() => setAbierto(true), []);
  const cerrar = useCallback(() => setAbierto(false), []);

  const agregar = (p: Producto) =>
    setItems((prev) => {
      const existe = prev.find((i) => i.id === p.id);
      if (existe) {
        return prev.map((i) =>
          i.id === p.id
            ? { ...i, cantidad: Math.min(i.cantidad + 1, MAX_POR_PRODUCTO) }
            : i
        );
      }
      return [
        ...prev,
        { id: p.id, nombre: p.nombre, precio: p.precio, imagen: p.imagen, cantidad: 1 },
      ];
    });

  const cambiarCantidad = (id: string, delta: number) =>
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id
            ? { ...i, cantidad: Math.min(i.cantidad + delta, MAX_POR_PRODUCTO) }
            : i
        )
        .filter((i) => i.cantidad > 0)
    );

  const quitar = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const vaciar = () => setItems([]);

  const cantidadTotal = items.reduce((s, i) => s + i.cantidad, 0);
  const total = items.reduce((s, i) => s + i.precio * i.cantidad, 0);

  return (
    <Contexto.Provider
      value={{
        items,
        cantidadTotal,
        total,
        abierto,
        abrir,
        cerrar,
        agregar,
        cambiarCantidad,
        quitar,
        vaciar,
      }}
    >
      {children}
    </Contexto.Provider>
  );
}

export function useCarrito() {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useCarrito debe usarse dentro de CarritoProvider");
  return ctx;
}