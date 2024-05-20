import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Import FormsModule
import { faker } from '@faker-js/faker';

import { UsuarioListComponent } from './usuario-list.component';
import { HttpClientModule } from '@angular/common/http';
import { UsuarioDetail } from '../usuarioDetail';
import { UsuarioService } from '../usuario.service';
import { RouterTestingModule } from '@angular/router/testing';

describe('UsuarioListComponent', () => {
  let component: UsuarioListComponent;
  let fixture: ComponentFixture<UsuarioListComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule, FormsModule], 
      declarations: [UsuarioListComponent],
      providers: [UsuarioService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UsuarioListComponent);
    component = fixture.componentInstance;

    for (let i = 0; i < 10; i++) {
      const usuario = new UsuarioDetail(
        faker.number.int(),
        faker.lorem.sentence(),
        faker.image.url(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        [],
        []
      );
      component.usuarios.push(usuario);
    }
    component.filtrerUsuarios = component.usuarios; 
    fixture.detectChanges();
    debug = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 10 <div.col.mb-2> elements', async(() => {
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      expect(debug.queryAll(By.css('div.col.mb-2'))).toHaveSize(10);
    });
  }));

  it('should have 10 <div.card.p-2> elements', async(() => {
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      expect(debug.queryAll(By.css('div.card.p-2'))).toHaveSize(10);
    });
  }));

  it('should have 10 <img> elements', async(() => {
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      expect(debug.queryAll(By.css('img'))).toHaveSize(10);
    });
  }));

  it('should have 10 <div.card-body> elements', async(() => {
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      expect(debug.queryAll(By.css('div.card-body'))).toHaveSize(10);
    });
  }));

  it('should have the corresponding src to the usuario image and alt to the usuario login', async(() => {
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      debug.queryAll(By.css('img')).forEach((img, i) => {
        expect(img.attributes['src']).toEqual(
          component.usuarios[i].urlFotoPerfil
        );

        expect(img.attributes['alt']).toEqual(
          component.usuarios[i].login
        );
      });
    });
  }));

  it('should have h5 tag with the usuario.login', async(() => {
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      debug.queryAll(By.css('h5.card-title')).forEach((h5, i) => {
        expect(h5.nativeElement.textContent).toContain(component.usuarios[i].login);
      });
    });
  }));

  it('should have 9 <div.col.mb-2> elements and the deleted usuario should not exist', async(() => {
    const usuario = component.usuarios.pop()!;
    component.filtrerUsuarios = component.usuarios; // Ensure filtrerUsuarios is updated
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      expect(debug.queryAll(By.css('div.col.mb-2'))).toHaveSize(9);

      debug.queryAll(By.css('div.col.mb-2')).forEach((selector, i) => {
        expect(selector.nativeElement.textContent).not.toContain(usuario.login);
      });
    });
  }));
});


