import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'ingredientes',
    loadChildren: () =>
      import('./ingrediente/ingrediente.module').then(
        (m) => m.IngredienteModule
      )
        },
  {
     path: 'usuario',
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
