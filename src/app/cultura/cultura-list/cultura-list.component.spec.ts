/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { faker } from '@faker-js/faker';


import { CulturaListComponent } from './cultura-list.component';
import { HttpClientModule } from '@angular/common/http';
import { Cultura } from '../cultura';
import { CulturaService } from '../cultura.service';
import { CulturaDetail } from '../cultura-detail';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';

describe('CulturaListComponent', () => {
  let component: CulturaListComponent;
  let fixture: ComponentFixture<CulturaListComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule, FormsModule],
      declarations: [ CulturaListComponent ],
      providers: [ CulturaService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CulturaListComponent);
    component = fixture.componentInstance;
    for(let i = 0; i < 10; i++) {
      const cultura = new CulturaDetail(
        faker.number.int(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.image.url(),
        [],
        []
      );
      component.culturas.push(cultura);
    }
    fixture.detectChanges();
    debug = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 10 <div.col.mb-2> elements', () => {
    expect(debug.queryAll(By.css('div.col.mb-2'))).toHaveSize(10)
  });
 
  it('should have 10 <card.p-2> elements', () => {
    expect(debug.queryAll(By.css('div.card.p-2'))).toHaveSize(10)
  });
 
  it('should have 10 <img> elements', () => {
    expect(debug.queryAll(By.css('img'))).toHaveSize(10)
  });
 
  it('should have 10 <div.card-body> elements', () => {
    expect(debug.queryAll(By.css('div.card-body'))).toHaveSize(10)
  });
 
  it('should have the corresponding src to the cultura image and alt to the cultura name', () => {
    debug.queryAll(By.css('img')).forEach((img, i)=>{
      expect(img.attributes['src']).toEqual(
        component.culturas[i].urlFoto)
 
      expect(img.attributes['alt']).toEqual(
        component.culturas[i].nombre)
    })
  });
 
  it('should have h5 tag with the cultura.nombre', () => {
    debug.queryAll(By.css('h5.card-title')).forEach((h5, i)=>{
      expect(h5.nativeElement.textContent).toContain(component.culturas[i].nombre)
    });
  });
 
  it('should have p tag with the cultura.descripcion', () => {
    debug.queryAll(By.css('p.card-text')).forEach((p, i)=>{
      expect(p.nativeElement.textContent).toContain(component.culturas[i].descripcion)
    });
  });
 
  it('should have 9 <div.col.mb-2> elements and the deleted cultura should not exist', () => {
    const cultura = component.culturas.pop()!;
    fixture.detectChanges();
    expect(debug.queryAll(By.css('div.col.mb-2'))).toHaveSize(9)
 
    debug.queryAll(By.css('div.col.mb-2')).forEach((selector, i)=>{
      expect(selector.nativeElement.textContent).not.toContain(cultura.nombre);
    });
  });

});
