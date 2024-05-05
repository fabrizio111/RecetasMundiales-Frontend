import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CulturaListComponent } from './cultura-list/cultura-list.component';
import { CulturaDetailComponent } from './cultura-detail/cultura-detail.component';

@NgModule({
  imports: [
    CommonModule
  ],
  exports: [CulturaListComponent],
  declarations: [CulturaListComponent, CulturaDetailComponent]
})
export class CulturaModule { }
