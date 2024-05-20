/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { faker } from '@faker-js/faker';

import { IngredienteListComponent } from './ingrediente-list.component';
import { HttpClientModule } from '@angular/common/http';
import { IngredienteService } from '../ingrediente.service';
import { IngredienteDetail } from '../ingrediente-detail';
import { RouterTestingModule } from '@angular/router/testing';

describe('IngredienteListComponent', () => {
  let component: IngredienteListComponent;
  let fixture: ComponentFixture<IngredienteListComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule],
      declarations: [IngredienteListComponent],
      providers: [IngredienteService],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IngredienteListComponent);
    component = fixture.componentInstance;
    for (let i = 0; i < 10; i++) {
      const ingrediente = new IngredienteDetail(
        faker.number.int(),
        faker.lorem.sentence(),
        faker.image.url(),
        []
      );
      component.filteredIngredientes.push(ingrediente);
    }
    fixture.detectChanges();
    debug = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 10 <div.col-4.mb-2> elements', () => {
    expect(debug.queryAll(By.css('div.col-4.mb-2'))).toHaveSize(10);
  });

  it('should have 10 <card.p-2> elements', () => {
    expect(debug.queryAll(By.css('div.card.p-2'))).toHaveSize(10);
  });

  it('should have 10 <img> elements', () => {
    expect(debug.queryAll(By.css('img'))).toHaveSize(10);
  });

  it('should have 10 <div.card-body> elements', () => {
    expect(debug.queryAll(By.css('div.card-body'))).toHaveSize(10);
  });

  it('should have the corresponding src to the ingrediente image and alt to the ingrediente name', () => {
    debug.queryAll(By.css('img')).forEach((img, i) => {
      expect(img.attributes['src']).toEqual(
        component.filteredIngredientes[i].urlFoto
      );

      expect(img.attributes['alt']).toEqual(
        component.filteredIngredientes[i].nombre
      );
    });
  });

  it('should have h5 tag with the ingrediente.nombre', () => {
    debug.queryAll(By.css('h5.card-title')).forEach((h5, i) => {
      expect(h5.nativeElement.textContent).toContain(
        component.filteredIngredientes[i].nombre
      );
    });
  });

  it('should have 9 <div.col-4.mb-2> elements and the deleted ingrediente should not exist', () => {
    const ingrediente = component.filteredIngredientes.pop()!;
    fixture.detectChanges();
    expect(debug.queryAll(By.css('div.col-4.mb-2'))).toHaveSize(9);

    debug.queryAll(By.css('div.col-4.mb-2')).forEach((selector, i) => {
      expect(selector.nativeElement.textContent).not.toContain(
        ingrediente.nombre
      );
    });
  });
});
