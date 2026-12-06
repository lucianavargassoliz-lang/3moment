// 1800 -> "Bs. 1.800"
export function formatearPrecio(n: number): string {
  return "Bs. " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}