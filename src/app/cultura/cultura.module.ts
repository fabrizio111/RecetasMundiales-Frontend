import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CulturaListComponent } from './cultura-list/cultura-list.component';

@NgModule({
  imports: [
    CommonModule
  ],
  exports: [CulturaListComponent],
  declarations: [CulturaListComponent]
})
export class CulturaModule { }
