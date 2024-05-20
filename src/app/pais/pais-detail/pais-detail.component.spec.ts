/* tslint:disable:no-unused-variable */
import { DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { faker } from '@faker-js/faker';
import { Cultura } from '../../cultura/cultura';
import { PaisDetail } from '../pais-detail';
import { HttpClientModule } from '@angular/common/http';
import { RouterTestingModule } from '@angular/router/testing';
import { PaisService } from '../pais.service';
import { PaisDetailComponent } from './pais-detail.component';

describe('PaisDetailComponent', () => {
  let component: PaisDetailComponent;
  let fixture: ComponentFixture<PaisDetailComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule],
      declarations: [ PaisDetailComponent ],
      providers: [ PaisService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaisDetailComponent);
    component = fixture.componentInstance;

    const culturas: Cultura[] = [];
    for(let i = 0; i < 3; i++){
      const cultura = new Cultura(
        faker.number.int(),
        faker.lorem.sentence(),
        faker.lorem.paragraph(),
        faker.image.url()
      );
      culturas.push(cultura);
    }

    component.paisDetail = new PaisDetail(
      faker.number.int(),
      faker.lorem.sentence(),
      faker.image.url(),
      culturas
    );


    fixture.detectChanges();
    debug = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a p.h3.p-3 element with paisDetail.nombre', () => {
    const element: HTMLElement = debug.query(By.css('p.h3.p-3')).nativeElement;
    expect(element.textContent).toContain(component.paisDetail.nombre);
  });

  it('should have an img element with src= paisDetail.urlFoto', () => {
    expect(debug.query(By.css('img')).attributes['src']).toEqual(
      component.paisDetail.urlFoto
    );
  });
 
  it('should have an img element with alt= paisDetail.nombre', () => {
    expect(debug.query(By.css('img')).attributes['alt']).toEqual(
      component.paisDetail.nombre
    );
  });

  it('should have 3 <dd> elements', () => {
    expect(debug.queryAll(By.css('dd.caption'))).toHaveSize(3)
  });


});
