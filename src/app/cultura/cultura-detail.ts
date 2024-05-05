import { Receta } from '../receta/receta';
import { Pais } from '../pais/pais';
import { Cultura } from './cultura';

export class CulturaDetail extends Cultura {
    recetas: Array<Receta> = [];
    paises: Array<Pais> = [];

    constructor(
        id: number,
        nombre: string,
        descripcion: string,
        urlFoto: string,
        recetas: Array<Receta>,
        paises: Array<Pais>
    ){
        super(id, nombre, descripcion, urlFoto);
        this.recetas = recetas;
        this.paises = paises;
    }
}
