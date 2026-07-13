export interface Producto {
  id: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  precioUSD: number;
  categoriaId: string;
  subcategoria?: string;
}

export interface ProductoDB {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number;
  precioUSD: number;
  categoriaId: number;
  subcategoria: string | null;
}
