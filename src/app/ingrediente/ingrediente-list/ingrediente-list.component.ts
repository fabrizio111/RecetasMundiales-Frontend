import { Component, OnInit } from '@angular/core';
import { Ingrediente } from '../ingrediente';
import { IngredienteService } from '../ingrediente.service';

@Component({
  selector: 'app-ingrediente-list',
  templateUrl: './ingrediente-list.component.html',
  styleUrls: ['./ingrediente-list.component.css'],
})
export class IngredienteListComponent implements OnInit {
  ingredientes: Array<Ingrediente> = [];

  constructor(private ingredienteService: IngredienteService) {}

  getIngredientes(): void {
    this.ingredienteService.getIngredientes().subscribe((ingredientes) => {
      this.ingredientes = ingredientes;
    });
  }

  ngOnInit(): void {
    this.getIngredientes();
  }
}
