import { Usuario } from "../usuario/usuario";

export class Receta {
    id: number;
    nombre: string;
    descripcion: string;
    procesoPreparacion: string;
    urlVideo: string;
    calificacionPromedio: number;
    usuario: Usuario;

    constructor(id: number, nombre: string, descripcion: string, procesoPreparacion: string, urlVideo: string, calificacionPromedio: number, usuario: Usuario) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.procesoPreparacion = procesoPreparacion;
        this.urlVideo = urlVideo;
        this.calificacionPromedio = calificacionPromedio;
        this.usuario = usuario;
    }
}
