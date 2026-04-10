# 📚 DSM- Desenvolvimento de Software Multiplataforma – FATEC/SJC

AV1 – Avaliação Individual desenvolvida para fins acadêmicos na disciplina **Técnicas de Programação I – DSM FATEC/SJC**.

# ✈️ Aerocode — Sistema de Gestão de Produção de Aeronaves
 
Sistema CLI desenvolvido em TypeScript para gerenciar o processo de produção
de aeronaves, desde o cadastro inicial até a entrega final ao cliente.
 
A **Aerocode** simula o ambiente de uma empresa aeronáutica — inspirada em casos
reais como a **Embraer** — permitindo o controle de aeronaves, peças, etapas de
produção, testes, funcionários e geração de relatórios.
 
## 📋 Requisitos
 
- Node.js 18 ou superior
- npm 9 ou superior
 
⚙️ Instalação
 
```
cd aerocode
npm install
```
 
🚀 Como executar
 
Modo desenvolvimento (sem compilar)
```
npm run dev
```
 
Modo produção (compilar e executar)
```
npm run build
npm start
```
 
## 🗂 Estrutura do projeto
 
``` bash
aerocode/
├── src/            # todo o código fonte
│   ├── enums/      # enumerações do sistema
│   ├── models/     # classes que representam as entidades (Aeronave, Peça, Etapa, Funcionário, Teste e Relatório)
│   ├── services/   # resumidamente são as regras de negócio e persistência, autenticação e leitura/escrita de arquivos
│   ├               # (armazena as listas de dados em memória, enquanto o sist roda | persiste esses dados em arq txt
│   ├               # carrega os dados dos arq quando o sist inicia
│   ├               # implementa as regras de negócio mais complexas como autenticação e controle de acesso)
│   ├── cli/        # menus e interação com o usuário
│   ├    ├── menu.ts            # menu principal e login
│   ├    ├── menuAeronave.ts    # menu de aeronave
│   ├    └── menuFuncionario.ts # menu de funcionário
│   ├
│   └── index.ts    # ponto de entrada do sistema
├── data/           # arquivos de dados
├── package.json    # configurações e dependências do projeto
├── tsconfig.json
└── README.md     
```

## 🌳 Estrutura de dependências das Classes

``` bash
models/
├── Funcionarios (NivelPermissao)     Peca (TipoPeca, StatusPeca)     Teste (TipoTeste, ResultadoTeste)
│       └── Etapa (StatusEtapa)            │                                    │
│                 └──────────────── Aeronave (TipoAeronave) ────────────────────┘
│                                          │
│                                      Relatorio
```

## 🖥 Estrutura de funcionamento do sistema

``` bash
Sistema inicia
     ↓
Tela de login
     ↓
Menu principal
     ↓
├── Gerenciar AERONAVES
│     ├── CADASTRAR aeronave
│     ├── EXCLUIR aeronave
│     ├── LISTAR aeronaves
│     ├── Adicionar PEÇA
│     ├── Adicionar ETAPA
│     ├── Adicionar TESTE
│     └── Gerar RELATÓRIO
│
├── Gerenciar FUNCIONÁRIOS
│     ├── CADASTRAR funcionário
│     ├── LISTAR funcionários
│     └── EXCLUIR funcionário
│
├── Logout
│
└── Sair do sistema
```
## 🔐 Níveis de acesso ao sistema AEROCODE

``` bash
| Funcionalidade         | Operador | Engenheiro | Administrador |
|------------------------|----------|------------|---------------|
| LISTAR aeronaves       |    X     |     X      |       X       |
| Adicionar PEÇA         |    X     |     X      |       X       |
| Adicionar ETAPA        |    -     |     X      |       X       |
| Adicionar TESTE        |    -     |     X      |       X       |
| Gerar RELATÓRIO        |    -     |     X      |       X       |
| CADASTRAR aeronave     |    -     |     -      |       X       |
| EXCLUIR aeronave       |    -     |     -      |       X       |
| Gerenciar FUNCIONÁRIOS |    -     |     -      |       X       |
```

## 💾 Persistência de dados
 
Os dados são salvos automaticamente em arquivos de texto no formato **JSON**
dentro da pasta `data/`:
 
- `funcionarios.json` —  dados dos funcionários
- `aeronaves.json` —     dados das aeronaves, peças, etapas e testes
- `relatorio_CODIGO.txt` — relatório de entrega de cada aeronave
 
## 🎯 Conceitos aplicados
 
- TypeScript com tipagem estática
- Programação Orientada a Objetos
- Enumerações (`enum`)
- Classes e construtores
- Encapsulamento e métodos de negócio
- Modularização
- Persistência em arquivos de texto
- Interface CLI
- Autenticação e controle de acesso por níveis de permissão
- Diagrama UML
 
## 🖥 Compatibilidade

- Windows 10 ou superior
- Ubuntu 24.04 ou superior 