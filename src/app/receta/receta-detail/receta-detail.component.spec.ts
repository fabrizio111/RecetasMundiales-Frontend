/* tslint:disable:no-unused-variable */
import { DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { faker } from '@faker-js/faker';
import { RecetaDetailComponent } from './receta-detail.component';

import { Cultura } from '../../cultura/cultura';
import { Ingrediente } from '../../ingrediente/ingrediente';
import { Usuario } from '../../usuario/usuario';
import { Comentario } from '../comentario';
import { Foto } from '../foto';
import { RecetaDetail } from '../recetaDetail';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientModule } from '@angular/common/http';

describe('RecetaDetailComponent', () => {
  let component: RecetaDetailComponent;
  let fixture: ComponentFixture<RecetaDetailComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule],
      declarations: [ RecetaDetailComponent ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
   fixture = TestBed.createComponent(RecetaDetailComponent);
   component = fixture.componentInstance;

   const usuario = new Usuario(
    faker.number.int(),
    faker.lorem.sentence(),
    faker.image.url(),
    faker.lorem.sentence(),
    faker.lorem.sentence(),
  );

  const culturas: Cultura[] = [];
  for(let i = 0; i < 3; i++) {
  const cultura = new Cultura(
    faker.number.int(),
    faker.lorem.sentence(),
    faker.lorem.sentence(),
    faker.lorem.sentence()
  );
  culturas.push(cultura);
  }

  const ingredientes: Ingrediente[] = [];
  for(let i = 0; i < 3; i++) {
    const ingrediente = new Ingrediente(
      faker.number.int(),
      faker.lorem.sentence(),
      faker.image.url()
    );
  ingredientes.push(ingrediente);
  }

  const fotos: Foto[] = [];
  for(let i = 0; i < 3; i++) {
    const foto = new Foto(
      faker.image.url()
    );
  fotos.push(foto);
  }

  const receta = new RecetaDetail(
    faker.number.int(),
      faker.lorem.sentence(),
      faker.lorem.sentence(),
      faker.lorem.sentence(),
      faker.internet.url(),
      faker.number.float(),
      usuario,
      culturas,
      ingredientes,
      fotos,
      []
    );

  const comentarios: Comentario[] = [];
  for(let i = 0; i < 3; i++) {
    const comentario = new Comentario(
      faker.number.int(),
      faker.lorem.sentence(),
      faker.date.past(),
      faker.number.float(),
      usuario,
      receta
    );
  comentarios.push(comentario);
  }

  receta.comentarios = comentarios;
  component.recetaDetail = receta;

   fixture.detectChanges();
   debug = fixture.debugElement;
 });

 it('should create', () => {
  expect(component).toBeTruthy();
});

 it('should display the recipe name', () => {
  const pElement = fixture.debugElement.query(By.css('.h1'));
  expect(pElement.nativeElement.textContent).toContain(component.recetaDetail.nombre);
});

it('should display the user profile picture', () => {
  const imgElement = fixture.debugElement.query(By.css('img.img-fluid'));
  expect(imgElement.nativeElement.src).toEqual(component.recetaDetail.usuario.urlFotoPerfil);
  expect(imgElement.nativeElement.alt).toEqual('Sin foto de perfil');
});

it('should display the user login', () => {
  const pElement = fixture.debugElement.query(By.css('.h3'));
  expect(pElement.nativeElement.textContent).toContain(component.recetaDetail.usuario.login);
});

it('should display the average rating', () => {
  const pElement = fixture.debugElement.query(By.css('p.h4.text-left'));
  expect(pElement.nativeElement.textContent).toContain(component.recetaDetail.calificacionPromedio);
});

it('should have 3 <div.col.text-center> elements', () => {
  expect(debug.queryAll(By.css('div.col.text-center'))).toHaveSize(3)
});

it('should display the video', () => {
  const sourceElement = fixture.debugElement.query(By.css('source'));

  expect(sourceElement.nativeElement.src).toContain(component.recetaDetail.urlVideo);
});

it('should have 3 <dd> elements', () => {
  expect(debug.queryAll(By.css('dd.caption'))).toHaveSize(3)
});

it('should display the first image of the receipe', () => {
  const divElement = fixture.debugElement.query(By.css('div.text-center.mb-3'));
  const imgElement = divElement.query(By.css('img.img-fluid'));

  expect(imgElement.nativeElement.src).toContain(component.recetaDetail.fotos[0].url);
});

it('should display the preparation process with aria-label', () => {
  const pElement = fixture.debugElement.query(By.css('p[aria-label="proceso"]'));

  expect(pElement.nativeElement.textContent.trim()).toEqual(component.recetaDetail.procesoPreparacion);
});

it('should have 3 <div.col-md-12.col-lg-10.col-xl-8> elements', () => {
  expect(debug.queryAll(By.css('div.col-md-12.col-lg-10.col-xl-8'))).toHaveSize(3)
});

});