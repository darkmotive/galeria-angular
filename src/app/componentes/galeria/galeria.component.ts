import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categoria, Imagen } from '../../models/imagen.model';
import { TarjetaImagenComponent } from '../tarjeta-imagen/tarjeta-imagen.component';
import { VisorImagenComponent } from '../visor-imagen/visor-imagen.component';

const CLAVE_FAVORITOS = 'galeria-favoritos';

// Componente principal (padre). Hace de "controlador": guarda el estado,
// filtra los datos y decide qué se muestra en la vista.
@Component({
  selector: 'app-galeria',
  imports: [FormsModule, TarjetaImagenComponent, VisorImagenComponent],
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.css',
})
export class GaleriaComponent {
  // Array de imágenes definido en el propio componente (no en el HTML)
  readonly imagenes: Imagen[] = [
    this.crear(1, 'Pala Siux', 'Pala de pádel Siux en azul y plata con agujeros en todo el plano.', 'Pádel', 'pala-siux'),
    this.crear(2, 'Pala Varlion', 'Pala de pádel Varlion en gris con detalles en turquesa.', 'Pádel', 'pala-varlion'),
    this.crear(3, 'Pala Kuikma', 'Pala de pádel Kuikma en gris y azul, con cordón y grip blanco.', 'Pádel', 'pala-kuikma'),
    this.crear(4, 'Raqueta Wilson', 'Raqueta de tenis Wilson con marco rojo y negro.', 'Tenis', 'raqueta-wilson'),
    this.crear(5, 'Raqueta Artengo', 'Raqueta de tenis Artengo en blanco y negro.', 'Tenis', 'raqueta-artengo'),
    this.crear(6, 'Pelotas de tenis', 'Dos botes de pelotas de tenis Kuikma de Decathlon.', 'Tenis', 'pelotas-tenis'),
    this.crear(7, 'Deportivas Kuikma', 'Zapatillas de pádel Kuikma en azul turquesa.', 'Calzado', 'deportivas-kuikma'),
    this.crear(8, 'Deportivas New Balance', 'Zapatillas New Balance en azul marino.', 'Calzado', 'deportivas-nb'),
    this.crear(9, 'Bolsa de deporte Babolat', 'Paletero Babolat en negro con detalles amarillos y azules.', 'Bolsas', 'bolsa-babolat'),
    this.crear(10, 'Bolsa de deporte Artengo', 'Bolsa de deporte Artengo en negro con detalles naranjas.', 'Bolsas', 'bolsa-artengo'),
  ];

  readonly categorias: (Categoria | 'Todas')[] = ['Todas', 'Pádel', 'Tenis', 'Calzado', 'Bolsas'];

  // Estado de la vista con signals
  categoriaActiva = signal<Categoria | 'Todas'>('Todas');
  textoBusqueda = signal('');
  soloFavoritas = signal(false);
  favoritos = signal<Set<number>>(this.leerFavoritos());
  indiceVisor = signal<number | null>(null);

  // Lista que realmente se pinta: se recalcula sola cuando cambia cualquier filtro
  imagenesFiltradas = computed(() => {
    const texto = this.normalizar(this.textoBusqueda());
    return this.imagenes.filter(img =>
      (this.categoriaActiva() === 'Todas' || img.categoria === this.categoriaActiva()) &&
      (!this.soloFavoritas() || this.favoritos().has(img.id)) &&
      (texto === '' || this.normalizar(img.titulo + ' ' + img.descripcion).includes(texto))
    );
  });

  abrirVisor(img: Imagen): void {
    this.indiceVisor.set(this.imagenesFiltradas().indexOf(img));
  }

  cerrarVisor(): void {
    this.indiceVisor.set(null);
  }

  alternarFavorito(id: number): void {
    this.favoritos.update(actual => {
      const nuevo = new Set(actual);
      nuevo.has(id) ? nuevo.delete(id) : nuevo.add(id);
      localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify([...nuevo])); // persistimos entre visitas
      return nuevo;
    });
  }

  limpiarFiltros(): void {
    this.categoriaActiva.set('Todas');
    this.textoBusqueda.set('');
    this.soloFavoritas.set(false);
  }

  private crear(id: number, titulo: string, descripcion: string, categoria: Categoria, fichero: string): Imagen {
    // Rutas relativas para que funcionen igual en local y en GitHub Pages (base-href distinto)
    return { id, titulo, descripcion, categoria, miniatura: `img/thumbs/${fichero}.jpg`, original: `img/full/${fichero}.jpg` };
  }

  private normalizar(texto: string): string {
    // Quitamos tildes y mayúsculas para que "padel" encuentre "Pádel"
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  private leerFavoritos(): Set<number> {
    try {
      return new Set<number>(JSON.parse(localStorage.getItem(CLAVE_FAVORITOS) ?? '[]'));
    } catch {
      return new Set<number>();
    }
  }
}
