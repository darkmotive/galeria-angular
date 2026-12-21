// Modelo de datos de cada imagen de la galería (capa Modelo del patrón MVC)
export type Categoria = 'Pádel' | 'Tenis' | 'Calzado' | 'Bolsas';

export interface Imagen {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: Categoria;
  miniatura: string; // ruta de la versión reducida (máx. 600 px) que se pinta en la rejilla
  original: string;  // ruta de la versión completa (máx. 1200 px) que se abre en el visor
}
