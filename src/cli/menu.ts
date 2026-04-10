import * as rl                              from 'readline-sync';
import { Funcionario }                      from '../models/Funcionario';
import { NivelPermissao }                   from '../enums/NivelPermissao';
import { carregarFuncionarios, autenticar } from '../services/FuncionariosService';
import { carregarAeronaves }                from '../services/AeronaveService';
import { menuAeronave }                     from './menuAeronave';
import { menuFuncionario }                  from './menuFuncionario';

function bloqueado(texto: string): string {
  return `\x1b[31m${texto} [ACESSO NEGADO]\x1b[0m`;
}

let funcionarioLogado: Funcionario | undefined; // Guarda o funcionário que está usando o sistema e indefinido, pois ninguém está logado ainda.

export function iniciarSistema(): void {
    console.log('================================================');
    console.log('\n            BEM-VINDO AO SISTEMA              ');
    console.log('\n            ✈︎     AEROCODE    ✈︎             ');
    console.log('\n================================================');

    carregarFuncionarios(); // sistema se inicia, primeiro carrega tds os dados dos arq para a memória
    carregarAeronaves();

    login();    // depois chama a tela de login
}

function login(): void {
    console.log('\n--- LOGIN ---');
    console.log('1. Fazer login');
    console.log('0. Sair do sistema');

    const opcao = rl.questionInt('\nOpção: ');

    if (opcao === 0) {
    console.log('\nSistema encerrado. Até logo!');
    process.exit(0);
    }

    if (opcao === 7) {
      console.log('\nSer Divino, esta opção não existe. Escolha o número 1 ou 0.');
      login();
      return;
    }

    if (opcao !== 1) {
      console.log('Opção inválida.');
      login();
      return;
    }

    const usuario = rl.question('\nUsuário: ');
    const senha   = rl.question('Senha: ', { hideEchoBack: true });
    // hideEchoback, oculta a senha enquanto digitada pelo usuário

    const funcionario = autenticar(usuario, senha);

    if (!funcionario) {
        console.log('Usuário ou Senha Inválidos. TENTE NOVAMENTE!!!');  // FUNC.RECURSIVA.
        login();    // Falhando o login, chama ela mesma novamente
        return;
    }

    funcionarioLogado = funcionario;
    console.log(`\nBem-vindo, ${funcionarioLogado.nome}! (${funcionarioLogado.nivelPermissao})`);
    menuPrincipal();
}

function menuPrincipal(): void {
    console.log('\n--- MENU PRINCIPAL ---');
    console.log('1. Gerenciar AERONAVES');

    if (funcionarioLogado!.nivelPermissao === NivelPermissao.ADMINISTRADOR) {
    console.log('2. Gerenciar FUNCIONÁRIOS');
  } else {
    console.log(bloqueado('2. Gerenciar Funcionários'));
  }

  console.log('9. Logout');
  console.log('0. Sair');

  const opcao = rl.questionInt('Opção: ');

  switch (opcao) {  // estrutura de decisão, compara o valor da opção com cada case e o executa
    
    case 1:
      menuAeronave(funcionarioLogado!); /* ! é um non-null assertion, "diz" ao TS que já foi verificado o 
                                        login antes e que pode confiar que o valor não é indefinido */
      break;
    
    case 2:
      if (funcionarioLogado!.nivelPermissao !== NivelPermissao.ADMINISTRADOR) {
        console.log('ACESSO NEGADO. Apenas administradores podem gerenciar funcionários!');
        break;
      }
      menuFuncionario();
      break;

    case 9:
      funcionarioLogado = undefined;
      console.log('\nLogout realizado com sucesso!');
      login();  // sai do login
      return;
    
    case 0:
      console.log('\nSistema encerrado. Até breve!');
      process.exit(0);  // encerra o sistema, indicando que o programa terminou sem erros
    
    default:    // quanto não corresponde a nenhum case, volta com a informação padrão de opção inválida
      console.log('Opção inválida.');
  }

  menuPrincipal();
}