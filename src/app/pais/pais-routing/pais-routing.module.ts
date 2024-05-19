import { NgModule } from '@angular/core';
import { PaisListComponent } from '../pais-list/pais-list.component';
import { PaisDetailComponent } from '../pais-detail/pais-detail.component';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  {
   path: 'list',
   component: PaisListComponent
 },
 {
   path: ':id',
   component: PaisDetailComponent
 }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class PaisRoutingModule { }
