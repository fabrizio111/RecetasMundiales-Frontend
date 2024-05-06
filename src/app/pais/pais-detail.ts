import { Cultura } from "../cultura/cultura";
import { Pais } from "./pais";

export class PaisDetail extends Pais{
    culturas: Array<Cultura> = [];

    constructor(
        id: number,
        nombre: string,
        urlFoto: string,
        culturas: Array<Cultura>
    ){
        super(id, nombre, urlFoto);
        this.culturas = culturas;
    }

}
