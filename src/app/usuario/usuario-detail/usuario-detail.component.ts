import { Component, Input, OnInit } from '@angular/core';
import { UsuarioDetail } from '../usuarioDetail';

@Component({
  selector: 'app-usuario-detail',
  templateUrl: './usuario-detail.component.html',
  styleUrls: ['./usuario-detail.component.css']
})
export class UsuarioDetailComponent implements OnInit {

  @Input() usuarioDetail!: UsuarioDetail;

  constructor() { }

  ngOnInit() {
  }

}
