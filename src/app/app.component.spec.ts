import { HttpClientModule } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { CulturaListComponent } from './cultura/cultura-list/cultura-list.component';
import { UsuarioListComponent } from './usuario/usuario-list/usuario-list.component';
import { IngredienteListComponent } from './ingrediente/ingrediente-list/ingrediente-list.component';
import { PaisListComponent } from './pais/pais-list/pais-list.component';
import { RecetaListComponent } from './receta/receta-list/receta-list.component';
import { YoutubeComponent } from './youtube/youtube.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, HttpClientModule],
      declarations: [
        AppComponent,
        CulturaListComponent,
        UsuarioListComponent,
        IngredienteListComponent,
        PaisListComponent,
        RecetaListComponent,
        YoutubeComponent,
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'newAngularApp'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('newAngularApp');
  });
});
