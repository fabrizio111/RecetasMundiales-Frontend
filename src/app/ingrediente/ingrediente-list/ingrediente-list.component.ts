import { Component, OnInit } from '@angular/core';
import { Ingrediente } from '../ingrediente';

@Component({
  selector: 'app-ingrediente-list',
  templateUrl: './ingrediente-list.component.html',
  styleUrls: ['./ingrediente-list.component.css'],
})
export class IngredienteListComponent implements OnInit {
  ingredientes: Array<Ingrediente> = [];

  constructor() {}

  ngOnInit() {}
}
