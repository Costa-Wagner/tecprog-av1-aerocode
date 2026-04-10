import * as rl             from 'readline-sync';
import { Funcionario }     from '../models/Funcionario';
import { Aeronave }        from '../models/Aeronave';
import { Peca }            from '../models/Peca';
import { Etapa }           from '../models/Etapa';
import { Teste }           from '../models/Teste';
import { Relatorio }       from '../models/Relatorio';
import { NivelPermissao }  from '../enums/NivelPermissao';
import { TipoAeronave }    from '../enums/TipoAeronave';
import { TipoPeca }        from '../enums/TipoPeca';
import { StatusPeca }      from '../enums/StatusPeca';
import { TipoTeste }       from '../enums/TipoTeste';
import { ResultadoTeste }  from '../enums/ResultadoTeste';
import {
  cadastrarAeronave,
  excluirAeronave,
  listarAeronaves,
  adicionarPecaAeronave,
  adicionarEtapaAeronave,
  adicionarTesteAeronave,
  buscarAeronavePorCodigo
} from '../services/AeronaveService';

function bloqueado(texto: string): string {
  return `\x1b[31m${texto} [ACESSO NEGADO]\x1b[0m`; // \x1b[31m - ativa \x1b[0m - reseta a cor vermelha no terminal
}

export function menuAeronave(funcionario: Funcionario): void {
  console.log('\n--- GERENCIAR AERONAVES ---');

  if (funcionario.nivelPermissao === NivelPermissao.ADMINISTRADOR) {
    console.log('1. CADASTRAR aeronave');
    console.log('2. EXCLUIR aeronave');
  } else {
    console.log(bloqueado('1. CADASTRAR aeronave'));
    console.log(bloqueado('2. EXCLUIR aeronave'));
  }

  console.log('3. LISTAR aeronaves');
  console.log('4. Adicionar PEÇA');

  if (funcionario.nivelPermissao !== NivelPermissao.OPERADOR) {
    console.log('5. Adicionar ETAPA');
    console.log('6. Adicionar TESTE');
    console.log('7. Gerar RELATÓRIO');
  } else {
    console.log(bloqueado('5. Adicionar ETAPA'));
    console.log(bloqueado('6. Adicionar TESTE'));
    console.log(bloqueado('7. Gerar RELATÓRIO'));
  }

  console.log('0. Voltar');

  const opcao = rl.questionInt('Opção: ');

  switch (opcao) {
    case 1:
      if (funcionario.nivelPermissao !== NivelPermissao.ADMINISTRADOR) {
        console.log('Acesso negado.');
        break;
      }
      cadastrarNovaAeronave();
      break;
    case 2:
      if (funcionario.nivelPermissao !== NivelPermissao.ADMINISTRADOR) {
        console.log('Acesso negado.');
        break;
      }
      excluirAeronaveMenu();
      break;    
    case 3:
      listarTodasAeronaves();
      break;
    case 4:
      adicionarPeca();
      break;
    case 5:
      if (funcionario.nivelPermissao === NivelPermissao.OPERADOR) {
        console.log('Acesso negado.');
        break;
      }
      adicionarEtapa();
      break;
    case 6:
      if (funcionario.nivelPermissao === NivelPermissao.OPERADOR) {
        console.log('Acesso negado.');
        break;
      }
      adicionarTeste();
      break;
    case 7:
      if (funcionario.nivelPermissao !== NivelPermissao.ADMINISTRADOR) {
        console.log('Acesso negado.');
        break;
      }
      gerarRelatorio();
      break;
    case 0:
      return;
    default:
      console.log('OPÇÃO INVÁLIDA!');
  }

  menuAeronave(funcionario);
}

function cadastrarNovaAeronave(): void {
  console.log('\n--- CADASTRAR AERONAVE ---');
  console.log('\n***deixe o campo em branco para cancelar esta operação***\n');

  const codigo = rl.question('Código: ');
    if (codigo.trim() === '') {
      console.log('Cadastro cancelado.');
      return;
    }
  const modelo = rl.question('Modelo: ');
    if (modelo.trim() === '') {
      console.log('Cadastro cancelado.');
      return;
    }
  const capacidadeStr = rl.question('Capacidade (passageiros): ');
    if (capacidadeStr.trim() === '') {
      console.log('Cadastro cancelado.');
      return;
    }
  const capacidade = parseInt(capacidadeStr);

  const alcanceStr = rl.question('Alcance (km): ');
    if (alcanceStr.trim() === '') {
      console.log('Cadastro cancelado.');
      return;
    }
  const alcance = parseInt(alcanceStr);

  console.log('\nTipo:');
  console.log('1. Comercial');
  console.log('2. Militar');
  const opcaoTipo = rl.questionInt('Opção: ');
  const tipo = opcaoTipo === 1 ? TipoAeronave.COMERCIAL : TipoAeronave.MILITAR; // se a opcaoTipo for 1, use Comercial, senão Militar

  const aeronave = new Aeronave(
    codigo,
    modelo,
    tipo,
    capacidade,
    alcance
  );
  
  const sucesso  = cadastrarAeronave(aeronave);
  if (sucesso) {
    console.log(`\nAeronave ${modelo} cadastrada com sucesso!`);
  }
}

function excluirAeronaveMenu(): void {
  console.log('\n--- EXCLUIR AERONAVE ---');
  console.log('\n***deixe o campo em branco para cancelar esta operação***\n');

  const codigo = rl.question('Código da aeronave: ');
  if (codigo.trim() === '') {
    console.log('Operação cancelada.');
    return;
  }

  const confirmacao = rl.question('Confirma a exclusão? (s/n): ');
  if (confirmacao.toLowerCase() !== 's') {
    console.log('Operação cancelada.');
    return;
  }

  const sucesso = excluirAeronave(codigo);
  if (sucesso) {
    console.log('Aeronave excluída com sucesso!');
  }
}

function listarTodasAeronaves(): void {
  console.log('\n--- LISTA DE AERONAVES ---');

  const aeronaves = listarAeronaves();

  if (aeronaves.length === 0) {
    console.log('Nenhuma aeronave cadastrada.');
    return;
  }

  aeronaves.forEach(a => {
    console.log('------------------------------------------------');
    a.exibirDetalhes();
  });

  console.log('------------------------------------------------');
}

function adicionarPeca(): void {
  console.log('\n--- ADICIONAR PEÇA ---');

  const codigo     = rl.question('Código da aeronave: ');
  const nome       = rl.question('Nome da peça: ');
  const fornecedor = rl.question('Fornecedor: ');

  console.log('\nTipo da peça:');
  console.log('1. Nacional');
  console.log('2. Importada');
  const opcaoTipo = rl.questionInt('Opção: ');
  const tipo = opcaoTipo === 1 ? TipoPeca.NACIONAL : TipoPeca.IMPORTADA;

  console.log('\nStatus da peça:');
  console.log('1. Em produção');
  console.log('2. Em transporte');
  console.log('3. Pronta');
  const opcaoStatus = rl.questionInt('Opção: ');
  let status: StatusPeca;
  switch (opcaoStatus) {
    case 1:  status = StatusPeca.EM_PRODUCAO;   break;
    case 2:  status = StatusPeca.EM_TRANSPORTE; break;
    default: status = StatusPeca.PRONTA;
  }

  const peca = new Peca(nome, tipo, fornecedor, status);
  adicionarPecaAeronave(codigo, peca);
  console.log(`\nPeça ${nome} adicionada com sucesso!`);
}

function adicionarEtapa(): void {
  console.log('\n--- ADICIONAR ETAPA ---');

  const codigo = rl.question('Código da aeronave: ');
  const nome   = rl.question('Nome da etapa: ');
  const prazo  = rl.question('Prazo: ');

  const etapa = new Etapa(nome, prazo);
  adicionarEtapaAeronave(codigo, etapa);
  console.log(`\nEtapa ${nome} adicionada com sucesso!`);
}

function adicionarTeste(): void {
  console.log('\n--- ADICIONAR TESTE ---');

  const codigo = rl.question('Código da aeronave: ');

  console.log('\nTipo de teste:');
  console.log('1. Elétrico');
  console.log('2. Hidráulico');
  console.log('3. Aerodinâmico');
  const opcaoTipo = rl.questionInt('Opção: ');
  let tipo: TipoTeste;
  switch (opcaoTipo) {
    case 1:  tipo = TipoTeste.ELETRICO;     break;
    case 2:  tipo = TipoTeste.HIDRAULICO;   break;
    default: tipo = TipoTeste.AERODINAMICO;
  }

  console.log('\nResultado:');
  console.log('1. Aprovado');
  console.log('2. Reprovado');
  const opcaoResultado = rl.questionInt('Opção: ');
  const resultado = opcaoResultado === 1 ? ResultadoTeste.APROVADO : ResultadoTeste.REPROVADO;

  const teste = new Teste(tipo, resultado);
  adicionarTesteAeronave(codigo, teste);
  console.log('\nTeste registrado com sucesso!');
}

function gerarRelatorio(): void {
  console.log('\n--- GERAR RELATÓRIO ---');

  // solicita o cód e busca a aeronave na memória
  const codigo      = rl.question('Código da aeronave: ');
  const aeronave    = buscarAeronavePorCodigo(codigo);

  // encerra a função se a aeronave não for encontrada
  if (!aeronave) {
    console.log('AERONAVE NÃO ENCONTRADA!');
    return;
  }

  // solicita os dados do cliente e data de entrega
  const nomeCliente = rl.question('Nome do cliente: ');
  const dataEntrega = rl.question('Data de entrega: ');

  // cria o relatório com os dados da aeronave e do cliente
  const relatorio = new Relatorio(aeronave, nomeCliente, dataEntrega);
  relatorio.salvar();   // salva o relatório em arq. de txt na pasta /data

  console.log('\n--- RELATÓRIO ---');
  console.log(relatorio.gerar());   // exibe o conteúdo do relatório no terminal
}