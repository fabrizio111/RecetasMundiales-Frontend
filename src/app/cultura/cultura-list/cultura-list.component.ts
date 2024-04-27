import { Component, OnInit } from '@angular/core';
import { Cultura } from '../cultura';
import { CulturaService } from '../cultura.service';

@Component({
  selector: 'app-cultura-list',
  templateUrl: './cultura-list.component.html',
  styleUrls: ['./cultura-list.component.css']
})
export class CulturaListComponent implements OnInit {

  culturas: Array<Cultura> = [];
  constructor(private culturaService: CulturaService) { }

  getCulturas(): void {
    this.culturaService.getCulturas().subscribe((culturas) => {
      this.culturas = culturas;
    });
  }

  ngOnInit() {
    this.getCulturas();
  }

}
