import { Component, HostListener, OnDestroy, OnInit, computed, input, output } from '@angular/core';
import { Imagen } from '../../models/imagen.model';

// Visor modal (lightbox) para ver la imagen ampliada con navegación anterior/siguiente.
@Component({
  selector: 'app-visor-imagen',
  templateUrl: './visor-imagen.component.html',
  styleUrl: './visor-imagen.component.css',
})
export class VisorImagenComponent implements OnInit, OnDestroy {
  imagenes = input.required<Imagen[]>(); // lista filtrada que se está mostrando
  indice = input.required<number>();

  cerrar = output<void>();
  cambiarIndice = output<number>();

  actual = computed(() => this.imagenes()[this.indice()]);

  // Mientras el visor está abierto la página de fondo no se desplaza
  ngOnInit(): void {
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  anterior(): void {
    const total = this.imagenes().length;
    this.cambiarIndice.emit((this.indice() - 1 + total) % total); // navegación circular
  }

  siguiente(): void {
    this.cambiarIndice.emit((this.indice() + 1) % this.imagenes().length);
  }

  // Atajos de teclado: Escape cierra, flechas navegan
  @HostListener('document:keydown', ['$event'])
  teclado(e: KeyboardEvent): void {
    if (e.key === 'Escape') this.cerrar.emit();
    if (e.key === 'ArrowLeft') this.anterior();
    if (e.key === 'ArrowRight') this.siguiente();
  }
}
