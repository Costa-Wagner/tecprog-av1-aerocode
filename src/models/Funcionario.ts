import { NivelPermissao } from '../enums/NivelPermissao';

export class Funcionario {          // é a info que cada func vai guardar
    id:             string;
    nome:           string;
    telefone:       string;
    endereco:       string;
    usuario:        string;
    senha:          string;
    nivelPermissao: NivelPermissao;

    constructor (
        id:             string,
        nome:           string,
        telefone:       string,
        endereco:       string,
        usuario:        string,
        senha:          string,
        nivelPermissao: NivelPermissao
    )

    {
        this.id             = id;   // atributo da classe q guarda esse valor = parâmetro no constructor
        this.nome           = nome;
        this.telefone       = telefone;
        this.endereco       = endereco;
        this.usuario        = usuario;
        this.senha          = senha;
        this.nivelPermissao = nivelPermissao;
    }
}