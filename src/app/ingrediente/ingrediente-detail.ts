import { Receta } from '../receta/receta';
import { Ingrediente } from './ingrediente';

export class IngredienteDetail extends Ingrediente {
  recetas: Array<Receta> = [];

  constructor(
    id: number,
    nombre: string,
    urlFoto: string,
    recetas: Array<Receta>
  ) {
    super(id, nombre, urlFoto);
    this.recetas = recetas;
  }
}
