/* tslint:disable:no-unused-variable */
import { DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { faker } from '@faker-js/faker';

import { HttpClientModule } from '@angular/common/http';
import { Cultura } from '../../cultura/cultura';
import { Ingrediente } from '../../ingrediente/ingrediente';
import { Usuario } from '../../usuario/usuario';
import { Foto } from '../foto';
import { RecetaService } from '../receta.service';
import { RecetaDetail } from '../recetaDetail';
import { RecetaListComponent } from './receta-list.component';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';

describe('RecetaListComponent', () => {
 let component: RecetaListComponent;
 let fixture: ComponentFixture<RecetaListComponent>;
 let debug: DebugElement;

 beforeEach(async(() => {
   TestBed.configureTestingModule({
     imports: [HttpClientModule, RouterTestingModule, FormsModule],
     declarations: [ RecetaListComponent ],
     providers: [ RecetaService ]
   })
   .compileComponents();
 }));

 beforeEach(() => {
   fixture = TestBed.createComponent(RecetaListComponent);
   component = fixture.componentInstance;

   const usuario = new Usuario(
    faker.number.int(),
    faker.lorem.sentence(),
    faker.image.url(),
    faker.lorem.sentence(),
    faker.lorem.sentence(),
  );

  const cultura = new Cultura(
    faker.number.int(),
    faker.lorem.sentence(),
    faker.lorem.sentence(),
    faker.lorem.sentence()
  );

  const ingrediente = new Ingrediente(
    faker.number.int(),
    faker.lorem.sentence(),
    faker.image.url()
  );

  const foto = new Foto(
    faker.image.url()
  );

   for(let i = 0; i < 10; i++) {
     const receta = new RecetaDetail(
       faker.number.int(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.internet.url(),
        faker.number.float(),
        usuario,
        [cultura],
        [ingrediente],
        [foto],
        []
     );
     component.recetas.push(receta);
   }
   fixture.detectChanges();
   debug = fixture.debugElement;
 });

 it('should create', () => {
   expect(component).toBeTruthy();
 });

 it('should have 10 <div.col-md-2.mb-2> elements', () => {
   expect(debug.queryAll(By.css('div.col-md-2.mb-2'))).toHaveSize(10)
 });

 it('should have 10 <card> elements', () => {
   expect(debug.queryAll(By.css('div.card'))).toHaveSize(10)
 });

 it('should have 10 <img> elements', () => {
   expect(debug.queryAll(By.css('img'))).toHaveSize(10)
 });

 it('should have 10 <div.card-body> elements', () => {
   expect(debug.queryAll(By.css('div.card-body'))).toHaveSize(10)
 });

 it('should have the corresponding src to the receta image and alt to the receta name', () => {
   debug.queryAll(By.css('img')).forEach((img, i)=>{
     expect(img.attributes['src']).toEqual(
       component.recetas[i].fotos[0].url)

     expect(img.attributes['alt']).toEqual(
       component.recetas[i].nombre)
   })
 });

 it('should have h5 tag with the receta.nombre', () => {
   debug.queryAll(By.css('h5.card-title')).forEach((h5, i)=>{
     expect(h5.nativeElement.textContent).toContain(component.recetas[i].nombre)
   });
 });

 it('should have p tag with the receta.usuario.login and the receta.calificacionPromedio', () => {
  debug.queryAll(By.css('p.card-text')).forEach((p, i) => {
    const receta = component.recetas[i];
    expect(p.nativeElement.textContent).toContain(receta.usuario.login);
    expect(p.nativeElement.textContent).toContain(receta.calificacionPromedio);
  });
});

 it('should have 9 <div.col-md-2.mb-2> elements and the deleted receta should not exist', () => {
   const receta = component.recetas.pop()!;
   fixture.detectChanges();
   expect(debug.queryAll(By.css('div.col-md-2.mb-2'))).toHaveSize(9)

   debug.queryAll(By.css('div.col-md-2.mb-2')).forEach((selector, i)=>{
     expect(selector.nativeElement.textContent).not.toContain(receta.nombre);
   });
 });

});