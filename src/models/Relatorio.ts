import * as fs      from 'fs';      // FileSystem - módulo que permite ler/escrever arq no computador
import * as path    from 'path';    // módulo que monta caminhos de pastas Windows \ e Linux / 
import { Aeronave}  from './Aeronave';

export class Relatorio {
    aeronave:       Aeronave;
    nomeCliente:    string;
    dataEntrega:    string;

    constructor (
        aeronave:       Aeronave,
        nomeCliente:    string,
        dataEntrega:    string
    )
    {
        this.aeronave       = aeronave;
        this.nomeCliente    = nomeCliente;
        this.dataEntrega    = dataEntrega;
    }

    gerar(): string {
        let conteudo = '';

        conteudo += '================================================\n';
        conteudo += '         RELATÓRIO DE ENTREGA - AEROCODE        \n';
        conteudo += '================================================\n';
        conteudo += `Cliente:      ${this.nomeCliente}\n`;
        conteudo += `Data Entrega: ${this.dataEntrega}\n`;
        conteudo += '------------------------------------------------\n';

        conteudo += 'AERONAVE\n';
        conteudo += `  Código:     ${this.aeronave.codigo}\n`;
        conteudo += `  Modelo:     ${this.aeronave.modelo}\n`;
        conteudo += `  Tipo:       ${this.aeronave.tipo}\n`;
        conteudo += `  Capacidade: ${this.aeronave.capacidade} passageiros\n`;
        conteudo += `  Alcance:    ${this.aeronave.alcance} km\n`;
        conteudo += '------------------------------------------------\n';        

        conteudo += 'PEÇAS UTILIZADAS\n';
        this.aeronave.pecas.forEach(p => {
        conteudo += `  - ${p.nome} | ${p.tipo} | ${p.fornecedor} | ${p.status}\n`;
        });
        conteudo += '------------------------------------------------\n';

        conteudo += 'ETAPAS REALIZADAS\n';
        this.aeronave.etapas.forEach(e => {
        conteudo += `  - ${e.nome} | Prazo: ${e.prazo} | Status: ${e.status}\n`;
        });
        conteudo += '------------------------------------------------\n';

        conteudo += 'TESTES REALIZADOS\n';
        this.aeronave.testes.forEach(t => {
        conteudo += `  - ${t.tipo} | Resultado: ${t.resultado}\n`;
        });
        conteudo += '================================================\n';

        return conteudo;
    }

    salvar(): void {
        const conteudo  = this.gerar();
        const pasta     = path.join(__dirname, '../../data'); // __dirname variável do Node.js, representa a pasta onde o arq atual está executando
        const arquivo   = path.join(pasta, `relatorio_${this.aeronave.codigo}.txt`); // o arq é nomeado como relatorio_"CODIGO".txt, assim cada aeronave t seu relatório

        if (!fs.existsSync(pasta)) {    // verifica se a pasta data/ já existe
            fs.mkdirSync(pasta, { recursive: true });   // cria a pasta qndo não existe
        }

        fs.writeFileSync(arquivo, conteudo, 'utf-8');   // escreve o conteúdo no arq. | utf-8 define o formato de codificação do tx, como acentos, caracteres especiais
        console.log(`Relatório salvo em: ${arquivo}`);
    }
}