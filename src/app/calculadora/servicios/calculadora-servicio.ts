import {Injectable, signal} from '@angular/core';

const numeros: string[] = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const operaciones: string[] = ['+', '-', '*', '/']
const teclasEspeciales: string[] = ['+/-', '%', '.', '=', 'C', 'Backspace'];

const MAX_DIGITOS = 10;


@Injectable({
  providedIn: 'root',
})
export class CalculadoraServicio {

  public resultado = signal('0');
  public ultimoOperador = signal('+');
  public subResultado = signal('0');

  public construirNumero(valor: string) {
    // Normalizar simbolos de pantalla a operadores internos
    const simboloEquivalente: Record<string, string> = {
      '÷': '/',
      'x': '*'
    };
    valor = simboloEquivalente[valor] ?? valor;

    // Validar que la tecla este permitida
    if (![...numeros, ...operaciones, ...teclasEspeciales].includes(valor)) {
      console.warn('Valor no permitido', valor);
      return;
    }

    // Teclas especiales
    switch (valor) {
      case '=':
        this.calcular();
        return;
      case 'C':
        this.limpiar();
        return;
      case 'Backspace':
        this.borrarUltimo();
        return;
      case '+/-':
        this.cambiarSigno();
        return;
      case '%':
        this.aplicarPorcentaje();
        return;
    }

    // Operadores
    if (operaciones.includes(valor)) {
      // Si ya hay una operacion pendiente, resolver antes de encadenar
      if (this.subResultado() !== '0') {
        this.calcular();
      }
      this.ultimoOperador.set(valor);
      this.subResultado.set(this.resultado());
      this.resultado.set('0');
      return;
    }

    // Punto decimal
    if (valor === '.') {
      if (!this.resultado().includes('.')) {
        this.resultado.update(v => v + '.');
      }
      return;
    }

    // A partir de aqui solo numeros: respetar el limite de digitos
    const digitos = this.resultado().replace('-', '').replace('.', '').length;
    if (digitos >= MAX_DIGITOS) return;

    if (this.resultado() === '0') {
      this.resultado.set(valor);
      return;
    }

    if (this.resultado() === '-0') {
      this.resultado.set('-' + valor);
      return;
    }

    this.resultado.update(v => v + valor);
  }

  private calcular() {
    const a = parseFloat(this.subResultado());
    const b = parseFloat(this.resultado());

    if (isNaN(a) || isNaN(b)) return;

    let res: number;
    switch (this.ultimoOperador()) {
      case '+':
        res = a + b;
        break;
      case '-':
        res = a - b;
        break;
      case '*':
        res = a * b;
        break;
      case '/':
        if (b === 0) {
          this.resultado.set('Error');
          this.subResultado.set('0');
          return;
        }
        res = a / b;
        break;
      default:
        return;
    }

    this.resultado.set(`${res}`);
    this.subResultado.set('0');
    this.ultimoOperador.set('+');
  }

  private limpiar() {
    this.resultado.set('0');
    this.subResultado.set('0');
    this.ultimoOperador.set('+');
  }

  private borrarUltimo() {
    const actual = this.resultado();
    // Un solo digito (o signo + digito) vuelve a '0'
    if (actual.length === 1 || (actual.length === 2 && actual.startsWith('-'))) {
      this.resultado.set('0');
      return;
    }
    this.resultado.update(v => v.slice(0, -1));
  }

  private cambiarSigno() {
    if (this.resultado() === '0') return;
    this.resultado.update(v => v.startsWith('-') ? v.slice(1) : '-' + v);
  }

  private aplicarPorcentaje() {
    const valor = parseFloat(this.resultado());
    if (isNaN(valor)) return;
    this.resultado.set(`${valor / 100}`);
  }

}
