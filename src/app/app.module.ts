import { NgModule } from '@angular/core';
import {
  BrowserModule,
  provideClientHydration,
} from '@angular/platform-browser';

import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CulturaModule } from './cultura/cultura.module';
import { UsuarioModule } from './usuario/usuario.module';
import { RecetaModule } from './receta/receta.module';
import { IngredienteModule } from './ingrediente/ingrediente.module';
import { PaisModule } from './pais/pais.module';
import { IngredienteRoutingModule } from './ingrediente/ingrediente-routing.module';
import { RecetaRoutingModule } from './receta/receta-routing.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    CulturaModule,
    UsuarioModule,
    IngredienteModule,
    RecetaModule,
    PaisModule,
    RecetaRoutingModule,
    IngredienteRoutingModule
  ],
  providers: [provideClientHydration()],
  bootstrap: [AppComponent],
})
export class AppModule {}
