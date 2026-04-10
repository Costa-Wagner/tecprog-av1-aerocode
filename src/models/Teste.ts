import { TipoTeste }        from '../enums/TipoTeste';
import { ResultadoTeste }   from '../enums/ResultadoTeste';

export class Teste {
    tipo:       TipoTeste;
    resultado:  ResultadoTeste;

    constructor (
        tipo:       TipoTeste,
        resultado:  ResultadoTeste
    )
    {
        this.tipo =         tipo;
        this.resultado =    resultado;
    }
}