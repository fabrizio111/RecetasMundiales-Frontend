import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IngredienteListComponent } from './ingrediente-list/ingrediente-list.component';
import { IngredienteDetailComponent } from './ingrediente-detail/ingrediente-detail.component';

@NgModule({
  imports: [CommonModule],
  declarations: [IngredienteListComponent, IngredienteDetailComponent],
  exports: [IngredienteListComponent],
})
export class IngredienteModule {}
