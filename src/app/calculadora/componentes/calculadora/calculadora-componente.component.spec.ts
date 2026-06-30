import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculadoraComponente } from './calculadora-componente.component';

describe('Calculadora', () => {
  let component: CalculadoraComponente;
  let fixture: ComponentFixture<CalculadoraComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculadoraComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(CalculadoraComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
