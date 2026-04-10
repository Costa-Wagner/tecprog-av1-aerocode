import { TipoPeca }     from '../enums/TipoPeca';
import { StatusPeca }   from '../enums/StatusPeca';

export class Peca{
    nome:       string;
    tipo:       TipoPeca;
    fornecedor: string;
    status:     StatusPeca;

    constructor (
        nome:       string,
        tipo:       TipoPeca,
        fornecedor: string,
        status:     StatusPeca
    )

    {
        this.nome =         nome;
        this.tipo =         tipo;
        this.fornecedor =   fornecedor;
        this.status =       status;
    }

    // método de negócio, recebe o novo status e atualiza o campo status da peça
    atualizarStatus(novoStatus: StatusPeca): void {
        this.status = novoStatus;
    }
}