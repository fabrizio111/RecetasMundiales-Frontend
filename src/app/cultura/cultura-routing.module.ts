import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CulturaListComponent } from './cultura-list/cultura-list.component';
import { CulturaDetailComponent } from './cultura-detail/cultura-detail.component';



const routes: Routes = [
    {
     path: 'list',
     component: CulturaListComponent
   },
   {
     path: ':id',
     component: CulturaDetailComponent
   },
];




@NgModule({
 imports: [RouterModule.forChild(routes)],
 exports: [RouterModule]
})
export class CulturaRoutingModule { }