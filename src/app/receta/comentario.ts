import { Usuario } from '../usuario/usuario';
import { Receta } from '../receta/receta';

export class Comentario {
  id: number;
  contenido: string;
  fechaPublicacion: any;
  calificacion: number;
  usuario: Usuario;
  receta: Receta;

  constructor(
    id: number,
    contenido: string,
    fechaPublicacion: any,
    calificacion: number,
    usuario: Usuario,
    receta: Receta
  ) {
    this.id = id;
    this.contenido = contenido;
    this.fechaPublicacion = fechaPublicacion;
    this.calificacion = calificacion;
    this.usuario = usuario;
    this.receta = receta;
  }
}
