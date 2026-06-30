import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotonCalculadora } from './boton-calculadora';

describe('BotonCalculadora', () => {
  let component: BotonCalculadora;
  let fixture: ComponentFixture<BotonCalculadora>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonCalculadora],
    }).compileComponents();

    fixture = TestBed.createComponent(BotonCalculadora);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
