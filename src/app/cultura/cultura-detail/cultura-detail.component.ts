import { Component, Input, OnInit } from '@angular/core';
import { Cultura } from '../cultura';
import { CulturaDetail } from '../cultura-detail';

@Component({
  selector: 'app-cultura-detail',
  templateUrl: './cultura-detail.component.html',
  styleUrls: ['./cultura-detail.component.css']
})
export class CulturaDetailComponent implements OnInit {

  @Input() culturaDetail!: CulturaDetail;

  constructor() { }

  ngOnInit() {
  }

}
