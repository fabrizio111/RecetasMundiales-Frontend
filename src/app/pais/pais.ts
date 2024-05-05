export class Pais {
    id: number;
    nombre: string;
    urlFoto: string;

    constructor(id: number, nombre: string, urlFoto: string){
        this.id = id;
        this.nombre = nombre;
        this.urlFoto = urlFoto;
    }
}