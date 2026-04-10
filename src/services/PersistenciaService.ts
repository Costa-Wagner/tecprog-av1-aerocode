// Salva e carrega todos os dados em arquivo

import * as fs      from 'fs';
import * as path    from 'path';

const PASTA_DATA = path.join(__dirname, '../../data');  // define o caminho da pasta uma única vez para ser reutilizado em todo o arq.

function garantirPasta(): void {    // verifica se a pasta /data existe antes de qualquer operação
    if (!fs.existsSync(PASTA_DATA)) {   // ! entra no if qndo a pasta não for encontrada
        fs.mkdirSync(PASTA_DATA, { recursive: true });  // não existindo, cria automaticamente e recursive garante isto também p subpastas
    }
}

export function salvarArquivo(nomeArquivo: string, dados: object[]): void { // recebe uma lista de qq tipo de objeto
    garantirPasta();
    const caminho = path.join(PASTA_DATA, nomeArquivo);
    const conteudo = JSON.stringify(dados, null, 2);    // converte a lista p txt no formaro JSON, identado em 2
    fs.writeFileSync(caminho, conteudo, 'utf-8');   // esreve o txt no arq
}

export function carregarArquivo(nomeArquivo: string): any[] {   // verifica se o arq existe, senão retorna lista vazia []
    garantirPasta();
    const caminho = path.join(PASTA_DATA, nomeArquivo);
    if(!fs.existsSync(caminho)) {
        return [];
    }
    const conteudo  = fs.readFileSync(caminho, 'utf-8');    // lÊ o conteúdo do arq como txt
    return JSON.parse(conteudo);    // converte o txt JSON de volta p uma lista de objetos
}