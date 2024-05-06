import { Component, OnInit } from '@angular/core';
import { RecetaService } from '../receta.service';
import { RecetaDetail } from '../recetaDetail';

@Component({
  selector: 'app-receta-list',
  templateUrl: './receta-list.component.html',
  styleUrls: ['./receta-list.component.css']
})
export class RecetaListComponent implements OnInit {
  recetas: Array<RecetaDetail> = [];
  selectedReceta!: RecetaDetail;
  selected = false;

  constructor(private recetaService: RecetaService) { }

  getRecetas(): void {
    this.recetaService.getRecetas().subscribe((recetas) => {
      this.recetas = recetas;
    });
  }

  onSelected(receta: RecetaDetail): void {
    this.selected = true;
    this.selectedReceta = receta;
  }

  ngOnInit() {
    this.getRecetas();
  }

}
