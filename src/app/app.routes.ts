import {Routes} from '@angular/router';
import CalculadoraVista from './calculadora/vistas/calculadora-vista/calculadora-vista';

export const routes: Routes = [
  {
    path: 'calculadora',
    loadComponent: () => CalculadoraVista
  },


  {
    path: '**', redirectTo: 'calculadora',
  }
];
