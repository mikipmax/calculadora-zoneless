import {Component} from '@angular/core';
import {CalculadoraComponente} from '../../componentes/calculadora/calculadora-componente.component';

@Component({
  selector: 'app-calculadora-vista',
  imports: [CalculadoraComponente],
  templateUrl: './calculadora-vista.html',
  styleUrl: './calculadora-vista.css'
})
export default class CalculadoraVista {
}
