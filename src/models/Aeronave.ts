import { TipoAeronave } from '../enums/TipoAeronave';
import { Peca } from './Peca';
import { Etapa } from './Etapa';
import { Teste } from './Teste';

export class Aeronave {
    codigo:     string;
    modelo:     string;
    tipo:       TipoAeronave;
    capacidade: number;
    alcance:    number;
    pecas:      Peca[];
    etapas:     Etapa[];
    testes:     Teste[];

    constructor (
        codigo:     string,
        modelo:     string,
        tipo:       TipoAeronave,
        capacidade: number,
        alcance:    number
    )
    {
        this.codigo     = codigo;
        this.modelo     = modelo;
        this.tipo       = tipo;
        this.capacidade = capacidade;
        this.alcance    = alcance;
        this.pecas      = [];
        this.etapas     = [];
        this.testes     = [];
    }

    exibirDetalhes(): void{     // apresenta todas as informações da aeronave
        console.log(`Código:    ${this.codigo}`);
        console.log(`Modelo:    ${this.modelo}`);
        console.log(`Tipo:      ${this.tipo}`);
        console.log(`Capacidade:${this.capacidade} passageiros`);
        console.log(`Alcance:   ${this.alcance} km`);
        console.log(`Peças:     ${this.pecas.length}`);
        console.log(`Etapas:    ${this.etapas.length}`);
        console.log(`Testes:    ${this.testes.length}`);
    }

    adicionarPeca(peca: Peca): void {
        this.pecas.push(peca);
    }

    adicionarEtapa(etapa: Etapa): void {
        this.etapas.push(etapa);
    }

    adicionarTeste(teste: Teste): void {
        this.testes.push(teste);
    }
}