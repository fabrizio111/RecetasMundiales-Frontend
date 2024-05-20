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
import { RecetaRoutingModule } from './receta/receta-routing.module';
import { CulturaRoutingModule } from './cultura/cultura-routing.module';
import { IngredienteRoutingModule } from './ingrediente/ingrediente-routing.module';
import { UsuarioRoutingModule } from './usuario/usuario-routing.module';
import { PaisRoutingModule } from './pais/pais-routing/pais-routing.module';
import { FormsModule } from '@angular/forms';
import { YoutubeModule } from './youtube/youtube.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    CulturaModule,
    UsuarioModule,
    IngredienteModule,
    RecetaModule,
    PaisModule,
    RecetaRoutingModule,
    CulturaRoutingModule,
    IngredienteRoutingModule,
    UsuarioRoutingModule,
    PaisRoutingModule,
    YoutubeModule
  ],
  providers: [provideClientHydration()],
  bootstrap: [AppComponent],
})
export class AppModule {}
