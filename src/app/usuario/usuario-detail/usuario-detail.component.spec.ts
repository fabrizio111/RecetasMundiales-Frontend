/* tslint:disable:no-unused-variable */
import { DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { faker } from '@faker-js/faker';
import { Cultura } from '../../cultura/cultura';
import { Ingrediente } from '../../ingrediente/ingrediente';
import { Foto } from '../../receta/foto';
import { RecetaDetail } from '../../receta/recetaDetail';
import { UsuarioDetail } from '../usuarioDetail';
import { UsuarioDetailComponent } from './usuario-detail.component';
import { HttpClientModule } from '@angular/common/http';
import { RouterTestingModule } from '@angular/router/testing';

describe('UsuarioDetailComponent', () => {
  let component: UsuarioDetailComponent;
  let fixture: ComponentFixture<UsuarioDetailComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule],
      declarations: [ UsuarioDetailComponent ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UsuarioDetailComponent);
    component = fixture.componentInstance;


    component.usuarioDetail = new UsuarioDetail(
      faker.number.int(),
      faker.lorem.sentence(),
      faker.image.url(),
      faker.lorem.sentence(),
      faker.lorem.sentence(),
      [],
      []
    );

    const culturas: Cultura[] = [];
    for (let i = 0; i < 3; i++) {
      const cultura = new Cultura (
        faker.number.int(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.image.url()
      );
      culturas.push(cultura);
    }

    const ingredientes: Ingrediente[] = [];
    for (let i = 0; i < 3; i++) {
      const ingrediente = new Ingrediente (
        faker.number.int(),
        faker.lorem.sentence(),
        faker.image.url()
      );
      ingredientes.push(ingrediente);
    }


    const fotos: Foto[] = [];
    for (let i = 0; i < 3; i++) {
      const foto = new Foto (
        faker.image.url()
      );
      fotos.push(foto);
    }

    const recetas: RecetaDetail[] = [];
    for (let i = 0; i < 3; i++) {
      const receta = new RecetaDetail (
        faker.number.int(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.number.int(),
        component.usuarioDetail,
        culturas,
        ingredientes,
        fotos,
        []
      );
      recetas.push(receta);
    }


    component.usuarioDetail= new UsuarioDetail(
      faker.number.int(),
      faker.lorem.sentence(),
      faker.image.url(),
      faker.lorem.sentence(),
      faker.lorem.sentence(),
      recetas,
      []
    );

    fixture.detectChanges();
    debug = fixture.debugElement;
  });

  it('should have a p.h3.p-3 element with usuarioDetail.login', () => {
    const element: HTMLElement = debug.query(By.css('p.h3.p-3')).nativeElement;
    expect(element.textContent).toContain(component.usuarioDetail.login);
  });
  it('should have an img element with src= usuarioDetail.image', () => {
    expect(debug.query(By.css('img')).attributes['src']).toEqual(
      component.usuarioDetail.urlFotoPerfil
    );
  });


  it('should have an img element with alt= bookDetail.login', () => {
    expect(debug.query(By.css('img')).attributes['alt']).toEqual(
      component.usuarioDetail.login
    );
  });
  it('should have 3 <dd> elements', () => {
    expect(debug.queryAll(By.css('dd.caption'))).toHaveSize(3)
  });
  it('should have one dd tag for component.usuarioDetail.bio', () => {
    const allDt : DebugElement[] = debug.queryAll(By.css('dt'));
    const node = allDt.find((value) => {
      return value.nativeElement.textContent == 'Bio';
    });
    expect(node?.nativeElement.nextSibling.textContent).toContain(component.usuarioDetail.bio);
  });


  it('should have one dd tag for component.usuarioDetail.nacionalidad', () => {
    const allDt : DebugElement[]= debug.queryAll(By.css('dt'));
    const node = allDt.find((value) => {
      return value.nativeElement.textContent == 'Nacionalidad';
    });
    expect(node?.nativeElement.nextSibling.textContent).toContain(component.usuarioDetail.nacionalidad);
  });

});
