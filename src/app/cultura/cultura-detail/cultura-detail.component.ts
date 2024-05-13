import { Component, Input, OnInit } from '@angular/core';
import { Cultura } from '../cultura';
import { CulturaDetail } from '../cultura-detail';
import { ActivatedRoute } from '@angular/router';
import { CulturaService } from '../cultura.service';

@Component({
  selector: 'app-cultura-detail',
  templateUrl: './cultura-detail.component.html',
  styleUrls: ['./cultura-detail.component.css']
})
export class CulturaDetailComponent implements OnInit {

  culturaId!: string;
  @Input() culturaDetail!: CulturaDetail;

  constructor(
    private route: ActivatedRoute,
    private culturaService: CulturaService
  ) { }

  getCultura(){
    this.culturaService.getCultura(this.culturaId).subscribe(cultura=>{
      this.culturaDetail = cultura
    })
  }

  ngOnInit() {
    if(this.culturaDetail === undefined){
      this.culturaId = this.route.snapshot.paramMap.get('id')!
      if(this.culturaId){
        this.getCultura();
      }
    }
  }

}
