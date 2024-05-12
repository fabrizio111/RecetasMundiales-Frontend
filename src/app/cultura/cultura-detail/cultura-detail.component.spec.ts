/* tslint:disable:no-unused-variable */
import { DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { faker } from '@faker-js/faker';
import { Pais } from '../../pais/pais';
import { RecetaDetail } from '../../receta/recetaDetail';
import { Usuario } from '../../usuario/usuario';
import { CulturaDetail } from '../cultura-detail';
import { CulturaDetailComponent } from './cultura-detail.component';
import { HttpClientModule } from '@angular/common/http';
import { RouterTestingModule } from '@angular/router/testing';
import { CulturaService } from '../cultura.service';

describe('CulturaDetailComponent', () => {
  let component: CulturaDetailComponent;
  let fixture: ComponentFixture<CulturaDetailComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule],
      declarations: [ CulturaDetailComponent ],
      providers: [CulturaService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CulturaDetailComponent);
    component = fixture.componentInstance;

    const paises: Pais[] = [];
    for(let i = 0; i < 3; i++){
      const pais = new Pais(
        faker.number.int(),
        faker.lorem.sentence(),
        faker.image.url()
      );
      paises.push(pais);
    }

    const usuario = new Usuario(
      faker.number.int(),
      faker.lorem.sentence(),
      faker.image.url(),
      faker.lorem.sentence(),
      faker.lorem.word()
    );

    const recetas: RecetaDetail[] = [];
    for(let i = 0; i < 3; i++){
      const receta = new RecetaDetail(
        faker.number.int(),
        faker.lorem.sentence(),
        faker.lorem.paragraph(),
        faker.lorem.paragraphs(),
        faker.image.url(),
        faker.number.float(),
        usuario,
        [],
        [],
        [],
        []
      );
      recetas.push(receta);
    }

    component.culturaDetail = new CulturaDetail(
      faker.number.int(),
      faker.lorem.sentence(),
      faker.lorem.paragraph(),
      faker.image.url(),
      recetas,
      paises
    );

    fixture.detectChanges();
    debug = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a p.h3.p-3 element with culturaDetail.name', () => {
    const element: HTMLElement = debug.query(By.css('p.h3.p-3')).nativeElement;
    expect(element.textContent).toContain(component.culturaDetail.nombre);
  });

  it('should have an img element with src= culturaDetail.urlFoto', () => {
    expect(debug.query(By.css('img')).attributes['src']).toEqual(
      component.culturaDetail.urlFoto
    );
  });

  it('should have an img element with alt= culturaDetail.nombre', () => {
    expect(debug.query(By.css('img')).attributes['alt']).toEqual(
      component.culturaDetail.nombre
    );
  });

  it('should have 3 <dd> elements', () => {
    expect(debug.queryAll(By.css('dd.caption'))).toHaveSize(3)
  });

  it('should have 3 <dd> elements', () => {
    expect(debug.queryAll(By.css('dd.caption2'))).toHaveSize(3)
  });

  it('should have one dd tag for component.culturaDetail.descripcion', () => {
    const allDt : DebugElement[] = debug.queryAll(By.css('dt'));
    const node = allDt.find((value) => {
      return value.nativeElement.textContent == 'Descripcion';
    });
    expect(node?.nativeElement.nextSibling.textContent).toContain(component.culturaDetail.descripcion);
  });

});
