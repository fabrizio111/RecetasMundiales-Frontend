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

  ngOnInit() {
    this.getCulturas();
  }

}
