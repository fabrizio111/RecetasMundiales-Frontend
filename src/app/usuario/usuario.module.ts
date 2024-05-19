import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuarioListComponent } from './usuario-list/usuario-list.component';
import { UsuarioDetailComponent } from './usuario-detail/usuario-detail.component';
import { RouterModule } from '@angular/router';
import { UsuarioRoutingModule } from './usuario-routing.module';
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    FormsModule, 
    UsuarioRoutingModule
  ],
  declarations: [UsuarioListComponent, UsuarioDetailComponent],
  exports: [UsuarioListComponent],
  
 })
 export class UsuarioModule { }
