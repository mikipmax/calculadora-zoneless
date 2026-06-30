import {Component, computed, inject, viewChildren} from '@angular/core';
import {BotonCalculadora} from '../boton-calculadora/boton-calculadora';
import {CalculadoraServicio} from '../../servicios/calculadora-servicio';

@Component({
  selector: 'calculadora',
  imports: [
    BotonCalculadora
  ],
  templateUrl: './calculadora-componente.component.html',
  styleUrl: './calculadora-componente.component.css',
  host: {
    '(document:keydown)': 'handleKeyboardEvent($event)'
  }
})
export class CalculadoraComponente {

  private calculadorServicio = inject(CalculadoraServicio);

  // get resultado() {
  //   return this.calculadorServicio.resultado;
  // }

  public resultado = computed(() => this.calculadorServicio.resultado())
  public ultimaOperador = computed(() => this.calculadorServicio.ultimoOperador())
  public subResultado = computed(() => this.calculadorServicio.subResultado())

  public listaBotonCalculadora = viewChildren(BotonCalculadora)

  //deprecated a futuro
  // @HostListener('document:keyup', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const teclaEquivalente: Record<string, string> = {
      Escape: 'C',
      Clear: 'C',
      'x': '*',
      "/": '÷',
      Enter: '='
    };

    const tecla = event.key;

    const teclaAux = teclaEquivalente[tecla] ?? tecla;

    this.calculadorServicio.construirNumero(teclaAux)

    this.listaBotonCalculadora().forEach(x => {
      x.keyboardPresionadoEstilo(teclaAux)
    })

  }

  // Click de boton
  manejarBoton(valor: string) {
    this.calculadorServicio.construirNumero(valor)
  }
}
