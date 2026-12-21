import { TestBed } from '@angular/core/testing';
import { GaleriaComponent } from './galeria.component';

// Juego de pruebas básico de la lógica de la galería
describe('GaleriaComponent', () => {
  let comp: GaleriaComponent;

  beforeEach(() => {
    localStorage.clear();
    comp = TestBed.createComponent(GaleriaComponent).componentInstance;
  });

  it('muestra las 12 imágenes al inicio', () => {
    expect(comp.imagenesFiltradas().length).toBe(12);
  });

  it('filtra por categoría', () => {
    comp.categoriaActiva.set('Mar');
    expect(comp.imagenesFiltradas().every(i => i.categoria === 'Mar')).toBe(true);
    expect(comp.imagenesFiltradas().length).toBe(3);
  });

  it('busca sin tener en cuenta tildes ni mayúsculas', () => {
    comp.textoBusqueda.set('LACTEA');
    expect(comp.imagenesFiltradas().map(i => i.titulo)).toEqual(['Vía Láctea']);
  });

  it('marca y desmarca favoritas y las guarda en localStorage', () => {
    comp.alternarFavorito(3);
    comp.soloFavoritas.set(true);
    expect(comp.imagenesFiltradas().map(i => i.id)).toEqual([3]);
    expect(JSON.parse(localStorage.getItem('galeria-favoritos')!)).toEqual([3]);
    comp.alternarFavorito(3);
    expect(comp.imagenesFiltradas().length).toBe(0);
  });

  it('abre el visor en la posición correcta de la lista filtrada', () => {
    comp.categoriaActiva.set('Noche');
    comp.abrirVisor(comp.imagenesFiltradas()[1]);
    expect(comp.indiceVisor()).toBe(1);
    comp.cerrarVisor();
    expect(comp.indiceVisor()).toBeNull();
  });
});
