import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CulturaListComponent } from './cultura-list/cultura-list.component';
import { CulturaDetailComponent } from './cultura-detail/cultura-detail.component';
import { RouterModule } from '@angular/router';
import { CulturaRoutingModule } from './cultura-routing.module';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    CulturaRoutingModule
  ],
  exports: [CulturaListComponent],
  declarations: [CulturaListComponent, CulturaDetailComponent]
})
export class CulturaModule { }
