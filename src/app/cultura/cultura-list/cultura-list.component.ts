import { Component, OnInit } from '@angular/core';
import { Cultura } from '../cultura';
import { CulturaService } from '../cultura.service';
import { CulturaDetail } from '../cultura-detail';

@Component({
  selector: 'app-cultura-list',
  templateUrl: './cultura-list.component.html',
  styleUrls: ['./cultura-list.component.css']
})
export class CulturaListComponent implements OnInit {

  selectedCultura!: CulturaDetail;
  selected: Boolean = false;
  culturas: Array<CulturaDetail> = [];
  searchTerm: string = '';
  filterTerm: string = ''; 

  constructor(private culturaService: CulturaService) { }

  onSelected(cultura: CulturaDetail): void{
    this.selected = true;
    this.selectedCultura = cultura;
  }
  getCulturas(): void {
    this.culturaService.getCulturas().subscribe((culturas) => {
      this.culturas = culturas;
    });
  }

  get filteredCulturas(): CulturaDetail[] {
    return this.culturas.filter(cultura => cultura.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()));
  }

  filtrarCulturas(): void {
    if (this.filterTerm) {
      this.culturaService.getCulturasWithFilter(this.filterTerm).subscribe(culturas => {
        this.culturas = culturas;
      });
    } else {
      this.getCulturas(); // Carga todas si no hay filtro
    }
  }

  ngOnInit() {
    this.getCulturas();
  }

}
