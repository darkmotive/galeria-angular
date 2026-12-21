import { Component, input, output } from '@angular/core';
import { Imagen } from '../../models/imagen.model';
import { CargaSuaveDirective } from '../../directivas/carga-suave.directive';

// Componente hijo: representa UNA imagen. No conoce el array ni la galería,
// solo recibe la imagen por @Input y avisa al padre con eventos @Output.
@Component({
  selector: 'app-tarjeta-imagen',
  imports: [CargaSuaveDirective],
  templateUrl: './tarjeta-imagen.component.html',
  styleUrl: './tarjeta-imagen.component.css',
})
export class TarjetaImagenComponent {
  imagen = input.required<Imagen>();
  favorita = input(false);

  seleccionada = output<Imagen>();
  favoritoCambiado = output<number>();

  abrir(): void {
    this.seleccionada.emit(this.imagen());
  }

  marcarFavorito(evento: Event): void {
    evento.stopPropagation(); // que el clic en el corazón no abra también el visor
    this.favoritoCambiado.emit(this.imagen().id);
  }
}
