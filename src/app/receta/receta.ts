import { Cultura } from "../cultura/cultura";
import { Ingrediente } from "../ingrediente/ingrediente";
import { Usuario } from "../usuario/usuario";
import { Foto } from "./foto";

export class Receta {
    id: number;
    nombre: string;
    descripcion: string;
    procesoPreparacion: string;
    urlVideo: string;
    calificacionPromedio: number;

    usuario: Usuario;
    culturas: Cultura[];
    ingredientes: Ingrediente[];
    fotos: Foto[];

    constructor(id: number, nombre: string, descripcion: string, procesoPreparacion: string, urlVideo: string, calificacionPromedio: number, usuario: Usuario, culturas: Cultura[], ingredientes: Ingrediente[], fotos: Foto[]) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.procesoPreparacion = procesoPreparacion;
        this.urlVideo = urlVideo;
        this.calificacionPromedio = calificacionPromedio;
        this.usuario = usuario;
        this.culturas = culturas;
        this.ingredientes = ingredientes;
        this.fotos = fotos;
    }
}
