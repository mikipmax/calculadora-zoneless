import { TestBed } from '@angular/core/testing';

import { CalculadoraServicio } from './calculadora-servicio';

describe('Calculadora', () => {
  let service: CalculadoraServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalculadoraServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
