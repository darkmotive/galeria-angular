import { Directive, ElementRef, HostListener, inject } from '@angular/core';

// Directiva de atributo propia: aplica un fundido cuando la imagen termina de cargar.
// Así evitamos el "salto" visual de las imágenes que se van descargando con lazy loading.
@Directive({
  selector: 'img[appCargaSuave]',
  host: { class: 'carga-suave' },
})
export class CargaSuaveDirective {
  private readonly el = inject(ElementRef<HTMLImageElement>);

  @HostListener('load')
  alCargar(): void {
    this.el.nativeElement.classList.add('cargada');
  }
}
