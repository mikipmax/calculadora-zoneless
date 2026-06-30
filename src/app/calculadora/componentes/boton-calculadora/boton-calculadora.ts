import {Component, ElementRef, HostBinding, input, InputSignal, OnInit, output, signal, viewChild} from '@angular/core';

@Component({
  selector: 'boton-calculadora',
  imports: [],
  templateUrl: './boton-calculadora.html',
  styleUrl: './boton-calculadora.css',
  host: {
    class: 'w-1/4 border-r border-b border-indigo-400',
    '[class.w-2/4]': 'esDobleTamanio()'
  }
})
export class BotonCalculadora implements OnInit {

  public presionado = output<string>();
  public valorBoton = viewChild<ElementRef<HTMLButtonElement>>("boton");

  public botonPresionado = signal(false);

  public esCambioColor: InputSignal<boolean> = input(false);
  public esDobleTamanio: InputSignal<boolean> = input(false);

  ngOnInit(): void {
    console.log(this.esCambioColor());
  }

  // no recomendado por angular
  // @HostBinding('class.w-2/4') get comandoDobleTamanio() {
  //   return this.esDobleTamanio();
  // }

  //  agrega o remueve la clase  bg-indigo-700  dinámicamente en tiempo de ejecución. No
  //   hace falta que esté declarada inicialmente en la propiedad  host  del  @Component
  // @HostBinding('class.is-comando-estilo') get comandoEstilo() {
  //   return this.esCambioColor();
  // }
  setearBoton() {
    if (!this.valorBoton()?.nativeElement) {
      return;
    }
    const valor = this.valorBoton()!.nativeElement.innerText.trim();
    this.presionado.emit(valor)
  }

  public keyboardPresionadoEstilo(key: string) {
    if (!this.valorBoton()) {
      return;
    }
    const valor = this.valorBoton()!.nativeElement.innerText.trim();
    if (valor !== key) {
      return;
    }
    this.botonPresionado.set(true)
    setTimeout(() => {

      this.botonPresionado.set(false)
    }, 100)
  }

}
