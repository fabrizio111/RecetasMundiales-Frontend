import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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
  filterString: string = '';

  constructor(
    private recetaService: RecetaService,
    private router: Router
  ) { }

  getRecetas(): void {
    this.recetaService.getRecetas().subscribe((recetas) => {
      this.recetas = recetas;
    });
  }

  applyFilterByIngrediente(): void {
    if (this.filterString.trim() !== '') {
      this.recetaService.getRecetasByIngrediente(this.filterString).subscribe(recetas => {
        this.recetas = recetas;
        this.updateURL();
      });
    } else {
      this.getRecetas();
    }
  }

  updateURL(): void {
    this.router.navigate(['/recetas/list'], { queryParams: { ingredient: this.filterString } });
  }

  onSelected(receta: RecetaDetail): void {
    this.selected = true;
    this.selectedReceta = receta;
  }

  ngOnInit() {
    this.getRecetas();
  }

}