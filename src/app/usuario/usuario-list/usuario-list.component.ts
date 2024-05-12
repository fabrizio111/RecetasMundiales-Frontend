import { Component, OnInit } from '@angular/core';
import { UsuarioDetail } from '../usuarioDetail';
import { Usuario } from '../usuario';
import { UsuarioService } from '../usuario.service';

@Component({
 selector: 'app-usuario-list',
 templateUrl: './usuario-list.component.html',
 styleUrls: ['./usuario-list.component.css']
})
export class UsuarioListComponent implements OnInit {

 usuarios: Array<UsuarioDetail> = [];
 selected: Boolean = false;
 selectedUsuario!: UsuarioDetail;

 constructor(private usuarioService: UsuarioService) { }

  ngOnInit() {
    this.getUsuarios();
  }

 getUsuarios(): void {
   this.usuarioService.getUsuarios().subscribe((usuarios) => {
     this.usuarios = usuarios;
   });
 }

 onSelected(usuario: UsuarioDetail): void {
  this.selected = true;
  this.selectedUsuario = usuario;
}

 

}
