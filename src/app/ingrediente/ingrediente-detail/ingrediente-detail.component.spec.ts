/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { IngredienteDetailComponent } from './ingrediente-detail.component';
import { Receta } from '../../receta/receta';
import { faker } from '@faker-js/faker';
import { Usuario } from '../../usuario/usuario';
import { IngredienteDetail } from '../ingrediente-detail';

describe('IngredienteDetailComponent', () => {
  let component: IngredienteDetailComponent;
  let fixture: ComponentFixture<IngredienteDetailComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [],
      declarations: [IngredienteDetailComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IngredienteDetailComponent);
    component = fixture.componentInstance;

    const recetas: Receta[] = [];
    const usuario = new Usuario(
      faker.number.int(),
      faker.lorem.sentence(),
      faker.image.url(),
      faker.lorem.sentence(),
      faker.lorem.word()
    );
    for (let i = 0; i < 3; i++) {
      const receta = new Receta(
        faker.number.int(),
        faker.lorem.sentence(),
        faker.lorem.paragraph(),
        faker.lorem.paragraphs(),
        faker.image.url(),
        faker.number.int(),
        usuario,
        [],
        [],
        []
      );
      recetas.push(receta);
    }

    component.ingredienteDetail = new IngredienteDetail(
      faker.number.int(),
      faker.lorem.sentence(),
      faker.image.url(),
      recetas
    );
    fixture.detectChanges();
    debug = fixture.debugElement;
  });

  it('should have a p.h3.p-3 element with ingredienteDetail.nombre', () => {
    const element: HTMLElement = debug.query(By.css('p.h3.p-3')).nativeElement;
    expect(element.textContent).toContain(component.ingredienteDetail.nombre);
  });

  it('should have an img element with src= ingredienteDetail.image', () => {
    expect(debug.query(By.css('img')).attributes['src']).toEqual(
      component.ingredienteDetail.urlFoto
    );
  });

  it('should have an img element with alt= ingredienteDetail.nombre', () => {
    expect(debug.query(By.css('img')).attributes['alt']).toEqual(
      component.ingredienteDetail.nombre
    );
  });

  it('should have 3 <dd> elements', () => {
    expect(debug.queryAll(By.css('dd.caption'))).toHaveSize(3);
  });
});
