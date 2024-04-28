import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IngredienteListComponent } from './ingrediente-list/ingrediente-list.component';

@NgModule({
  imports: [CommonModule],
  declarations: [IngredienteListComponent],
  exports: [IngredienteListComponent],
})
export class IngredienteModule {}
