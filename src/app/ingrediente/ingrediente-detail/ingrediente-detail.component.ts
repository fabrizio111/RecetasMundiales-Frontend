import { Component, Input, OnInit } from '@angular/core';
import { Ingrediente } from '../ingrediente';
import { IngredienteDetail } from '../ingrediente-detail';

@Component({
  selector: 'app-ingrediente-detail',
  templateUrl: './ingrediente-detail.component.html',
  styleUrls: ['./ingrediente-detail.component.css'],
})
export class IngredienteDetailComponent implements OnInit {
  @Input() ingredienteDetail!: IngredienteDetail;

  constructor() {}

  ngOnInit() {}
}
