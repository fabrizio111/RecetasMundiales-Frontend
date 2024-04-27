
export class Cultura {
    id: number;
    nombre: string;
    descripcion: string;
    urlFoto: string;

    constructor(
        id: number,
        nombre: string,
        descripcion: string,
        urlFoto: string,
    ) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.urlFoto = urlFoto;
    }

}
