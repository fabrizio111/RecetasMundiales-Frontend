import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecetaListComponent } from './receta/receta-list/receta-list.component';

const routes: Routes = [
  {path: '', component: RecetaListComponent},
  {path: 'recetas', loadChildren: () => import ('./receta/receta.module').then(m=> m.RecetaModule)},
  {path: 'culturas', loadChildren: () => import ('./cultura/cultura.module').then(m=> m.CulturaModule)},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
