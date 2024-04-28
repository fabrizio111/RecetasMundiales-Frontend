import { Cultura } from "../cultura/cultura";

export class Receta {
    id: number;
    nombre: string;
    descripcion: string;
    procesoPreparacion: string;
    urlVideo: string;
    calificacionPromedio: number;

    culturas: Cultura[];

    constructor(id: number, nombre: string, descripcion: string, procesoPreparacion: string, urlVideo: string, calificacionPromedio: number, culturas: Cultura[]) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.procesoPreparacion = procesoPreparacion;
        this.urlVideo = urlVideo;
        this.calificacionPromedio = calificacionPromedio;
        this.culturas = culturas;
    }
}
