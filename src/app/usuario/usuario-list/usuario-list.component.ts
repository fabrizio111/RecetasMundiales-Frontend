import { Component, OnInit } from '@angular/core';
import { UsuarioDetail } from '../usuarioDetail';
import { UsuarioService } from '../usuario.service';

@Component({
  selector: 'app-usuario-list',
  templateUrl: './usuario-list.component.html',
  styleUrls: ['./usuario-list.component.css']
})
export class UsuarioListComponent implements OnInit {

  usuarios: Array<UsuarioDetail> = [];
  filtrerUsuarios: Array<UsuarioDetail> = [];
  selected: Boolean = false;
  minRecipes: number = 0;
  selectedUsuario!: UsuarioDetail;
  login = '';
  letra = '';
  abecedario: string[] = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');

  constructor(private usuarioService: UsuarioService) { }

  ngOnInit() {
    this.getUsuarios();
  }

  getUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe((usuarios) => {
      this.usuarios = usuarios;
      this.filtrerUsuarios = this.usuarios;
    });
  }

  filterUsuariosByRecipeCount(): void {
    if (this.minRecipes != 0 || this.minRecipes<0 ) {
      this.usuarioService.filterUsuariosByRecipesCount(this.minRecipes)
        .subscribe(usuarios => this.usuarios = usuarios);
    } else{
      this.getUsuarios();
    }
  }

  filterUsuariosByLogin(): void {
    if (this.login != '') {
      this.usuarios = this.filtrerUsuarios.filter(usuario => usuario.login.includes(this.login));
    } else {
      this.getUsuarios();
    }
  }

  filterUsuariosByLetter(letra: string): void {
    if (letra != '') {
      this.usuarios = this.filtrerUsuarios.filter(usuario => usuario.login.toLowerCase().startsWith(letra.toLowerCase()));
    } else {
      this.getUsuarios();
    }
  } 

  onSelected(usuario: UsuarioDetail): void {
    this.selected = true;
    this.selectedUsuario = usuario;
    this.minRecipes = 0;
    this.login = '';
    this.letra = '';
  }

}


