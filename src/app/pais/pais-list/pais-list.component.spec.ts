import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { faker } from '@faker-js/faker';

import { PaisListComponent } from './pais-list.component';
import { HttpClientModule } from '@angular/common/http';
import { Pais } from '../pais';
import { PaisService } from '../pais.service';
import { PaisDetail } from '../pais-detail';

describe('PaisListComponent', () => {
  let component: PaisListComponent;
  let fixture: ComponentFixture<PaisListComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      declarations: [ PaisListComponent ],
      providers: [ PaisService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaisListComponent);
    component = fixture.componentInstance;

    // Generar 10 países con faker
    for (let i = 0; i < 10; i++) {
      const pais = new PaisDetail(
        faker.number.int(),
        faker.lorem.sentence(),
        faker.image.url(),
        []
      );
      component.paises.push(pais);
    }
    component.filteredPaises = component.paises;

    fixture.detectChanges();
    debug = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 10 <div.col.mb-2> elements', () => {
    expect(debug.queryAll(By.css('div.col.mb-2'))).toHaveSize(10);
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

  it('should have the corresponding src to the country image and alt to the country name', () => {
    debug.queryAll(By.css('img')).forEach((img, i) => {
      expect(img.attributes['src']).toEqual(component.paises[i].urlFoto);
      expect(img.attributes['alt']).toEqual(component.paises[i].nombre);
    });
  });

  it('should have h5 tag with the pais.nombre', () => {
    debug.queryAll(By.css('h5.card-title')).forEach((h5, i) => {
      expect(h5.nativeElement.textContent).toContain(component.paises[i].nombre);
    });
  });

  it('should have 9 <div.col.mb-2> elements and the deleted country should not exist', () => {
    const pais = component.paises.pop()!;
    component.filteredPaises = component.paises;
    fixture.detectChanges();
    expect(debug.queryAll(By.css('div.col.mb-2'))).toHaveSize(9);

    debug.queryAll(By.css('div.col.mb-2')).forEach((selector, i) => {
      expect(selector.nativeElement.textContent).not.toContain(pais.nombre);
    });
  });

  it('should filter countries by name', () => {
    const input = fixture.debugElement.query(By.css('#search-box')).nativeElement;
    input.value = component.paises[0].nombre; // Filtra por el nombre del primer país
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const filteredCards = fixture.debugElement.queryAll(By.css('.card'));
    expect(filteredCards.length).toBe(1);
    expect(filteredCards[0].nativeElement.textContent).toContain(component.paises[0].nombre);
  });
});
