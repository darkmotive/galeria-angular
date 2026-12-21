import { TestBed } from '@angular/core/testing';
import { GaleriaComponent } from './galeria.component';

// Juego de pruebas básico de la lógica de la galería
describe('GaleriaComponent', () => {
  let comp: GaleriaComponent;

  beforeEach(() => {
    localStorage.clear();
    comp = TestBed.createComponent(GaleriaComponent).componentInstance;
  });

  it('muestra las 10 imágenes al inicio', () => {
    expect(comp.imagenesFiltradas().length).toBe(10);
  });

  it('filtra por categoría', () => {
    comp.categoriaActiva.set('Pádel');
    expect(comp.imagenesFiltradas().every(i => i.categoria === 'Pádel')).toBe(true);
    expect(comp.imagenesFiltradas().length).toBe(3);
  });

  it('busca sin tener en cuenta tildes ni mayúsculas', () => {
    comp.textoBusqueda.set('RAQUETA');
    expect(comp.imagenesFiltradas().map(i => i.titulo)).toEqual(['Raqueta Wilson', 'Raqueta Artengo']);
    comp.textoBusqueda.set('padel');
    expect(comp.imagenesFiltradas().length).toBe(4); // 3 palas + zapatillas de pádel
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
    comp.categoriaActiva.set('Tenis');
    comp.abrirVisor(comp.imagenesFiltradas()[1]);
    expect(comp.indiceVisor()).toBe(1);
    comp.cerrarVisor();
    expect(comp.indiceVisor()).toBeNull();
  });
});
