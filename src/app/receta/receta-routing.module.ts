import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RecetaListComponent } from './receta-list/receta-list.component';
import { RecetaDetailComponent} from './receta-detail/receta-detail.component';


const routes: Routes = [
    {
     path: 'list',
     component: RecetaListComponent
   },
   {
     path: ':id',
     component: RecetaDetailComponent
   },
];




@NgModule({
 imports: [RouterModule.forChild(routes)],
 exports: [RouterModule]
})
export class RecetaRoutingModule { }