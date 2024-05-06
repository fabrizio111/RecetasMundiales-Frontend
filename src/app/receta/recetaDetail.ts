import { Cultura } from "../cultura/cultura";
import { Ingrediente } from "../ingrediente/ingrediente";
import { Usuario } from "../usuario/usuario";
import { Comentario } from "./comentario";
import { Foto } from "./foto";
import { Receta } from "./receta";

export class RecetaDetail extends Receta{
    culturas: Cultura[];
    ingredientes: Ingrediente[];
    fotos: Foto[];
    comentarios: Comentario[];

    constructor(id: number, nombre: string, descripcion: string, procesoPreparacion: string, urlVideo: string, calificacionPromedio: number, usuario: Usuario, culturas: Cultura[], ingredientes: Ingrediente[], fotos: Foto[], comentarios: Comentario[]) {
        super(id, nombre, descripcion, procesoPreparacion, urlVideo, calificacionPromedio, usuario);
        this.culturas = culturas;
        this.ingredientes = ingredientes;
        this.fotos = fotos;
        this.comentarios = comentarios;
    }
}
