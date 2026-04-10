//Gerencia as Aeronaves

import { Aeronave }         from '../models/Aeronave';
import { Peca }             from '../models/Peca';
import { Etapa }            from '../models/Etapa';
import { Teste }            from '../models/Teste';
import { TipoAeronave }     from '../enums/TipoAeronave';
import { TipoPeca }         from '../enums/TipoPeca';
import { StatusPeca }       from '../enums/StatusPeca';
import { StatusEtapa }      from '../enums/StatusEtapa';
import { TipoTeste }        from '../enums/TipoTeste';
import { ResultadoTeste }   from '../enums/ResultadoTeste';
import { salvarArquivo,
        carregarArquivo }   from './PersistenciaService';
    
const ARQUIVO = 'aeronaves.json';

let aeronaves: Aeronave[] = [];

export function carregarAeronaves(): void {
    const dados = carregarArquivo(ARQUIVO);
    aeronaves = dados.map(d => {
        const a = new Aeronave (
            d.codigo,
            d.modelo,
            d.tipo as TipoAeronave,
            d.capacidade,
            d.alcance
        );

        a.pecas = d.pecas.map((p: any) => new Peca (
            p.nome,
            p.tipo      as TipoPeca,
            p.fornecedor,
            p.status    as StatusPeca
        ));

        a.etapas = d.etapas.map((e: any) => {
            const etapa = new Etapa(e.nome, e.prazo);
            etapa.status = e.status as StatusEtapa;
            return etapa;
        });

        a.testes= d.testes.map((t: any) => new Teste (
            t.tipo      as TipoTeste,
            t.resultado as ResultadoTeste
        ));

        return a;
    });
}

export function salvarAeronaves(): void {
    salvarArquivo(ARQUIVO, aeronaves);   
}

export function listarAeronaves(): Aeronave[] {
    return aeronaves;
}

export function buscarAeronavePorCodigo(codigo: string): Aeronave | undefined {
    return aeronaves.find(a => a.codigo === codigo);
}

export function cadastrarAeronave(aeronave: Aeronave): boolean {
    const jaExiste = aeronaves.find(a => a.codigo === aeronave.codigo);
    if (jaExiste) {
        console.log("ERRO: já existe uma aeronave com este código.");
        return false;
    }
    aeronaves.push(aeronave);
    salvarAeronaves();
    return true;
}

export function excluirAeronave(codigo: string): boolean {
  const index = aeronaves.findIndex(a => a.codigo === codigo);
  if (index === -1) {
    console.log("Erro: aeronave não encontrada.");
    return false;
  }
  aeronaves.splice(index, 1);
  salvarAeronaves();
  return true;
}

export function adicionarPecaAeronave(codigo: string, peca: Peca): void {
    const aeronave = buscarAeronavePorCodigo(codigo);   // busca a aeronave
    if (!aeronave) {                                   // verifica a existência
        console.log("ERRO: aeronave não encontrada.");
        return;
    }
    aeronave.adicionarPeca(peca);   // executa a ação
    salvarAeronaves(); // salva os dados atualizados
}

export function adicionarEtapaAeronave(codigo: string, etapa: Etapa): void {
  const aeronave = buscarAeronavePorCodigo(codigo);
  if (!aeronave) {
    console.log("Erro: aeronave não encontrada.");
    return;
  }
  aeronave.adicionarEtapa(etapa);
  salvarAeronaves();
}

export function adicionarTesteAeronave(codigo: string, teste: Teste): void {
  const aeronave = buscarAeronavePorCodigo(codigo);
  if (!aeronave) {
    console.log("Erro: aeronave não encontrada.");
    return;
  }
  aeronave.adicionarTeste(teste);
  salvarAeronaves();
}