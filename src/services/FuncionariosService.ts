// Gerencia Funcionários e Autenticação

import { Funcionario }                      from '../models/Funcionario';
import { NivelPermissao }                   from '../enums/NivelPermissao';
import { salvarArquivo, carregarArquivo }   from './PersistenciaService';

const ARQUIVO = 'funcionarios.json';

let funcionarios: Funcionario[] = [];   //é a lista q está "viva na memória" enquanto o sist roda. Fechando o sistema, ela some
export function carregarFuncionarios(): void {
    const dados = carregarArquivo(ARQUIVO);     // traz os dados do arq JSON como objetos simples
    funcionarios = dados.map(d => {     // percorre cada obj simples e reconstrói um obj Func real
        const f = new Funcionario (
            d.id,
            d.nome,
            d.telefone,
            d.endereco,
            d.usuario,
            d.senha,
            d.nivelPermissao as NivelPermissao
        );
        return f;
    });
}

export function salvarFuncionarios(): void {
    salvarArquivo(ARQUIVO, funcionarios);
}

export function listarFuncionarios(): Funcionario[] {
    return funcionarios;
}

export function buscarFuncionarioPorId(id: string): Funcionario | undefined {   // retorna Func ou indefinido
    return funcionarios.find(f => f.id === id);
}

export function cadastrarFuncionario(funcionario: Funcionario): boolean {
    const jaExiste = funcionarios.find(f => f.id === funcionario.id);
    if (jaExiste) {
        console.log("ERRO: Já existe um funcionário com este id.");
        return false;
    }
    funcionarios.push(funcionario);
    salvarFuncionarios();
    return true;
}

export function excluirFuncionario(id: string): boolean {
  const index = funcionarios.findIndex(f => f.id === id);
  if (index === -1) {
    console.log("Erro: funcionário não encontrado.");
    return false;
  }
  funcionarios.splice(index, 1);
  salvarFuncionarios();
  return true;
}

/* procura um func que tenha exatamente aquele usuário e senha.
 Encontrando, retorna o Funcionário, confirmando login bem sucedido. Senão, undefined */
export function autenticar(usuario: string, senha: string): Funcionario | undefined {
    return funcionarios.find(f => f.usuario === usuario && f.senha === senha);
}

export function verificarPermissao(funcionario: Funcionario, nivel: NivelPermissao): boolean {
    if (funcionario.nivelPermissao === NivelPermissao.ADMINISTRADOR) {  // p Admin, retorna sempre True
        return true;
    }
    return funcionario.nivelPermissao === nivel;
}
