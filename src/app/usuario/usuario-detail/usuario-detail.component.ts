import { Component, Input, OnInit } from '@angular/core';
import { UsuarioDetail } from '../usuarioDetail';
import { ActivatedRoute } from '@angular/router';
import { UsuarioService } from '../usuario.service';

@Component({
  selector: 'app-usuario-detail',
  templateUrl: './usuario-detail.component.html',
  styleUrls: ['./usuario-detail.component.css']
})
export class UsuarioDetailComponent implements OnInit {
  usuarioId!: string;
  @Input() usuarioDetail!: UsuarioDetail;
  

  constructor(
    private route: ActivatedRoute,
    private usuarioService: UsuarioService
  ) {}
 
  getUsuario(){
    this.usuarioService.getUsuario(this.usuarioId).subscribe(usuario=>{
      this.usuarioDetail = usuario;
    })
  }
 
  ngOnInit() {
    if(this.usuarioDetail === undefined){
      this.usuarioId = this.route.snapshot.paramMap.get('id')!
      if (this.usuarioId) {
        this.getUsuario();
      }
    }
  }
 }
