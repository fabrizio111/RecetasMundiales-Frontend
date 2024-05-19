import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecetaListComponent } from './receta/receta-list/receta-list.component';

const routes: Routes = [

  {path: '', component: RecetaListComponent},
  {path: 'recetas', loadChildren: () => import ('./receta/receta.module').then(m=> m.RecetaModule)},
  {path: 'culturas', loadChildren: () => import ('./cultura/cultura.module').then(m=> m.CulturaModule)},
  {path: 'paises', loadChildren: () => import('./pais/pais.module').then(m => m.PaisModule)},

  {
    path: 'ingredientes',
    loadChildren: () =>
      import('./ingrediente/ingrediente.module').then(
        (m) => m.IngredienteModule
      ),
  },
  {
     path: 'usuarios',
    loadChildren: () =>
      import('./usuario/usuario.module').then(
        (m) => m.UsuarioModule
      )
   }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
