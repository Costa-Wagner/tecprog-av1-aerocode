import * as rl  from 'readline-sync';
import { Funcionario } from '../models/Funcionario';
import { NivelPermissao } from '../enums/NivelPermissao';
import { 
    cadastrarFuncionario,
    listarFuncionarios,
    excluirFuncionario
} from '../services/FuncionariosService';

export function menuFuncionario(): void {
    console.log('\n--- GERENCIAR FUNCIONÁRIOS ---');
    console.log('1. CADASTRAR Funcionário');
    console.log('2. LISTAR Funcionários');
    console.log('3. EXCLUIR Funcionário');
    console.log('0. VOLTAR');

    const opcao = rl.questionInt('Opção: ');

    switch (opcao) {
        case 1: cadastrarNovoFuncionario(); break;
        case 2: listarTodosFuncionarios();  break;
        case 3: excluirFuncionarioMenu();  break;
        case 0:
            return; // sai da função e retornaa para o menu anterior
        default:
            console.log('OPÇÃO INVÁLIDA!');
    }

    menuFuncionario();  // FUNC.RECURSIVA - chama ela mesma p q o menu continue aparecendo após cada ação, até a escolha de 0.Voltar
}

function cadastrarNovoFuncionario(): void {
    console.log('\n--- CADASTRAR FUNCIONÁRIO ---');
    console.log('\n***deixe o campo em branco para cancelar esta operação***\n');

    const id = rl.question('ID: ');
        if (id.trim() === '') {
        console.log('Cadastro cancelado.');
        return;        // sai da função sem fazer nada
    }
    const nome = rl.question('Nome: ');
        if (nome.trim() === '') {
        console.log('Cadastro cancelado.');
        return;
    }
    const telefone = rl.question('Telefone: ');
        if (telefone.trim() === '') {
        console.log('Cadastro cancelado.');
        return;
    }
    const endereco = rl.question('Endereço: ');
        if (endereco.trim() === '') {
        console.log('Cadastro cancelado.');
        return;
    }
    const usuario = rl.question('Usuário: ');
        if (usuario.trim() === '') {
        console.log('Cadastro cancelado.');
        return;
    }
    const senha = rl.question('Senha: ', {hideEchoBack: true}); // hideEchoback, oculta a senha enquanto digitada pelo usuário
    if (senha.trim() === '') {
        console.log('Cadastro cancelado.');
        return;
    }

    console.log('\nNÍVEL DE PERMISSÃO:');
    console.log('1. Administrador');
    console.log('2. Engenheiro')
    console.log('3. Operador');

    const opcao = rl.questionInt('Opção: ');

    let nivelPermissao: NivelPermissao;

    switch (opcao) {    // usuário digita um núm. e o switch busca um enum, fazendo a conversão de forma segura
        case 1: nivelPermissao = NivelPermissao.ADMINISTRADOR;  break;
        case 2: nivelPermissao = NivelPermissao.ENGENHEIRO;     break;
        case 3: nivelPermissao = NivelPermissao.OPERADOR;       break;
        default:
            console.log('OPÇÃO INVÁLIDA! Seu acesso será definico como OPERADOR!');
            nivelPermissao = NivelPermissao.OPERADOR;
    }

    const funcionario = new Funcionario(
        id,
        nome,
        telefone,
        endereco,
        usuario,
        senha,
        nivelPermissao
    );

    const sucesso = cadastrarFuncionario(funcionario);
    if (sucesso) {
        console.log(`\nFuncionário ${nome} cadastrado com sucesso!`);
    }
}

function listarTodosFuncionarios(): void {  // declara a função q será chamada quando o usuário escolher a opção delistar no menu
    console.log('\n--- LISTA DE FUNCIONÁRIOS ---');  // Título q será exibido no terminal

    const funcionarios = listarFuncionarios();  // traz a lista de func da memória p dentro desta função

    if (funcionarios.length === 0) {    // verifica se a lista está vazia
        console.log('Nenhum funcionário cadastrado.');
        return;
    }

    funcionarios.forEach(f => {
        console.log('------------------------------------------------');
        console.log(`ID:        ${f.id}`);
        console.log(`Nome:      ${f.nome}`);
        console.log(`Telefone:  ${f.telefone}`);
        console.log(`Endereço:  ${f.endereco}`);
        console.log(`Usuário:   ${f.usuario}`);
        console.log(`Permissão  ${f.nivelPermissao}`);
    });

    console.log('------------------------------------------------');
}

function excluirFuncionarioMenu(): void {
  console.log('\n--- EXCLUIR FUNCIONÁRIO ---');
  console.log('\n***deixe o campo em branco para cancelar esta operaçao***\n');

  const id = rl.question('ID do funcionário: ');
  if (id.trim() === '') {
    console.log('Operação cancelada.');
    return;
  }

  const confirmacao = rl.question('Confirma a exclusão? (s/n): ');
  if (confirmacao.toLowerCase() !== 's') {
    console.log('Operação cancelada.');
    return;
  }

  const sucesso = excluirFuncionario(id);
  if (sucesso) {
    console.log('Funcionário excluído com sucesso!');
  }
}