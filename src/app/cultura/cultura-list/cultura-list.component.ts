import { Component, OnInit } from '@angular/core';
import { Cultura } from '../cultura';

@Component({
  selector: 'app-cultura-list',
  templateUrl: './cultura-list.component.html',
  styleUrls: ['./cultura-list.component.css']
})
export class CulturaListComponent implements OnInit {

  culturas: Array<Cultura> = [];
  constructor() { }

  ngOnInit() {
  }

}
