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
    this.crear(1, 'Amanecer en la sierra', 'Las primeras luces tiñen de rosa las crestas de la sierra.', 'Montaña', 'montana-amanecer'),
    this.crear(2, 'Cumbres nevadas', 'Pico cubierto de nieve en un día despejado de invierno.', 'Montaña', 'cumbres-nevadas'),
    this.crear(3, 'Bosque en el valle', 'Pinar al pie de las colinas con el sol de media mañana.', 'Montaña', 'bosque-valle'),
    this.crear(4, 'Atardecer en la costa', 'El sol se esconde en el horizonte y se refleja en el agua.', 'Mar', 'atardecer-costa'),
    this.crear(5, 'Bahía a mediodía', 'Aguas turquesas y una pequeña isla frente a la bahía.', 'Mar', 'bahia-mediodia'),
    this.crear(6, 'Luna sobre el mar', 'Noche tranquila con la luna iluminando el oleaje.', 'Mar', 'luna-sobre-el-mar'),
    this.crear(7, 'Skyline al atardecer', 'Silueta de los rascacielos con el sol justo detrás.', 'Ciudad', 'skyline-atardecer'),
    this.crear(8, 'Ciudad nocturna', 'Ventanas encendidas en la ciudad que no duerme.', 'Ciudad', 'ciudad-nocturna'),
    this.crear(9, 'Niebla urbana', 'Edificios que se difuminan entre la niebla de la mañana.', 'Ciudad', 'niebla-urbana'),
    this.crear(10, 'Vía Láctea', 'Cielo limpio de contaminación lumínica lleno de estrellas.', 'Noche', 'via-lactea'),
    this.crear(11, 'Aurora boreal', 'Cortinas de luz verde bailando sobre las colinas.', 'Noche', 'aurora-boreal'),
    this.crear(12, 'Luna llena en el bosque', 'La luna llena asoma por encima de los pinos.', 'Noche', 'luna-llena-bosque'),
  ];

  readonly categorias: (Categoria | 'Todas')[] = ['Todas', 'Montaña', 'Mar', 'Ciudad', 'Noche'];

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
    // Quitamos tildes y mayúsculas para que "montana" encuentre "Montaña"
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
