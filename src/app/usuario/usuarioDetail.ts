import { Receta } from "../receta/receta";
import { Usuario } from "./usuario";


export class UsuarioDetail extends Usuario {
  recetas: Array<Receta> = [];


  constructor(
    id: number,
    login: string,
    urlFotoPerfil: string,
    bio: string,
    nacionalidad: string,
    recetas: Array<Receta>
  ) {
    super(id, login, urlFotoPerfil, bio, nacionalidad);
    this.recetas = recetas;
  }
}