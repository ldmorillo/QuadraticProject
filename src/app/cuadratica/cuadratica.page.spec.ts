import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CuadraticaPage } from './cuadratica.page';

describe('CuadraticaPage', () => {
  let component: CuadraticaPage;
  let fixture: ComponentFixture<CuadraticaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CuadraticaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
