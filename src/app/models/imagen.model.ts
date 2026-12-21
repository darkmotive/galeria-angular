// Modelo de datos de cada imagen de la galería (capa Modelo del patrón MVC)
export type Categoria = 'Montaña' | 'Mar' | 'Ciudad' | 'Noche';

export interface Imagen {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: Categoria;
  miniatura: string; // ruta de la versión reducida (600x400) que se pinta en la rejilla
  original: string;  // ruta de la versión completa (1200x800) que se abre en el visor
}
