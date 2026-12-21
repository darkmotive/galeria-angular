import { Component } from '@angular/core';
import { GaleriaComponent } from './componentes/galeria/galeria.component';

@Component({
  selector: 'app-root',
  imports: [GaleriaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly anio = new Date().getFullYear();
}
