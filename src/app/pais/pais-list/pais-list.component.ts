import { Component, OnInit } from '@angular/core';
import { PaisService } from '../pais.service';
import { PaisDetail } from '../pais-detail';

@Component({
  selector: 'app-pais-list',
  templateUrl: './pais-list.component.html',
  styleUrls: ['./pais-list.component.css']
})
export class PaisListComponent implements OnInit {
  selectedPais!: PaisDetail;
  selected: Boolean = false;
  paises: Array<PaisDetail> = [];
  filteredPaises: Array<PaisDetail> = [];
  constructor(private paisService: PaisService) { }

  onSelected(pais: PaisDetail): void {
    this.selected = true;
    this.selectedPais = pais;
  }

  getPaises(): void {
    this.paisService.getPaises().subscribe((paises) => {
      this.paises = paises;
      this.filteredPaises = paises;
    });
  }

  filterPaises(searchText: string): void {
    if (!searchText) {
      this.filteredPaises = this.paises;
    } else {
      this.filteredPaises = this.paises.filter(pais =>
        pais.nombre.toLowerCase().includes(searchText.toLowerCase())
      );
    }
  }

  ngOnInit(): void {
    this.getPaises();
  }

}
