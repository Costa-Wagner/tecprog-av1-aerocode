import { StatusEtapa } from '../enums/StatusEtapa';
import { Funcionario } from './Funcionario';

export class Etapa {
    nome:           string;
    prazo:          string;
    status:         StatusEtapa;
    funcionarios:   Funcionario[];

    constructor (
        nome:   string,
        prazo:  string
    )

    {
        this.nome = nome;
        this.prazo = prazo;
        this.status = StatusEtapa.PENDENTE;
        this.funcionarios = [];
    }
    
    iniciar(): void {
        if (this.status !== StatusEtapa.PENDENTE) {
            console.log("ERRO: a etapa só pode ser iniciada se estiver pendente.");
            return;
        }
        this.status = StatusEtapa.ANDAMENTO;
    }   

    finalizar(): void {
        if (this.status !== StatusEtapa.ANDAMENTO) {
            console.log("ERRO: a etapa só pode ser finalizada se estiver em andamento.");
            return;
        }
        this.status = StatusEtapa.CONCLUIDA;
    }

    associarFuncionario(funcionario: Funcionario): void {
        const jaExiste = this.funcionarios.find(f => f.id === funcionario.id);
        if (jaExiste) {
            console.log("ERRO: funcionário já está asspciado a estapa");
            return;
        }
        this.funcionarios.push(funcionario);
    }

    listarFuncionarios(): void {
        this.funcionarios.forEach(f => {
            console.log(`- ${f.nome} (${f.nivelPermissao})`);
        });
    }
}