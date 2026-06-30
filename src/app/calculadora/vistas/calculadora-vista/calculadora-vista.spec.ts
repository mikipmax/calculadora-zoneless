import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculadoraVista } from './calculadora-vista';

describe('CalculadoraVista', () => {
  let component: CalculadoraVista;
  let fixture: ComponentFixture<CalculadoraVista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculadoraVista],
    }).compileComponents();

    fixture = TestBed.createComponent(CalculadoraVista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
