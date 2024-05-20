import { Component, OnInit } from '@angular/core';
import { Ingrediente } from '../ingrediente';
import { IngredienteService } from '../ingrediente.service';
import { IngredienteDetail } from '../ingrediente-detail';

@Component({
  selector: 'app-ingrediente-list',
  templateUrl: './ingrediente-list.component.html',
  styleUrls: ['./ingrediente-list.component.css'],
})
export class IngredienteListComponent implements OnInit {
  ingredientes: Array<IngredienteDetail> = [];
  filteredIngredientes: Array<IngredienteDetail> = [];
  selectedIngrediente!: IngredienteDetail;
  selected: Boolean = false;

  constructor(private ingredienteService: IngredienteService) {}

  filterResults(text: string) {
    this.selected = false;
    if (!text) {
      this.filteredIngredientes = this.ingredientes;
      return;
    }

    this.filteredIngredientes = this.ingredientes.filter((ingrediente) =>
      ingrediente?.nombre.toLowerCase().includes(text.toLowerCase())
    );
  }

  onSelected(ingrediente: IngredienteDetail): void {
    this.selected = true;
    this.selectedIngrediente = ingrediente;
  }

  getIngredientes(): void {
    this.ingredienteService.getIngredientes().subscribe((ingredientes) => {
      this.ingredientes = ingredientes;
      this.filteredIngredientes = ingredientes;
    });
  }

  ngOnInit(): void {
    this.getIngredientes();
  }
}
