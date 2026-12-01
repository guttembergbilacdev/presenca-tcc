# Sistema de Presença e Notas (TCC)

Registra a presença e as notas dos alunos e mostra, em um painel web, **quantas faltas** cada aluno teve, a **% de presença**, a **média das notas** e a **situação** (Aprovado, Recuperação, Reprovado ou Reprovado por falta).

Tecnologias: Node.js, Express, SQLite3 (ES Modules). Mesma estrutura em camadas dos trabalhos do curso.

## Como rodar

```powershell
npm install        # só na primeira vez (baixa express e sqlite3)
npm run seed       # cria dados de exemplo (opcional, só roda se o banco estiver vazio)
npm start          # sobe o servidor
```

Aparecendo `Servidor rodando em http://localhost:3000` e `Conectado ao banco de dados com sucesso.`, abra **http://localhost:3000** no navegador para ver o painel.

Regra do terminal: o terminal do `npm start` **fica aberto**. Para testar, use o Thunder Client ou um segundo terminal (botão **+**).

## Mapa das pastas (o que cada arquivo faz)

```
presenca-tcc/
├── index.js                    Ponto de entrada: liga o Express, o site e as rotas
├── database.sqlite             O banco (criado sozinho ao rodar)
├── public/                     Painel web (o que o navegador mostra)
│   ├── index.html              Estrutura da página
│   ├── estilo.css              Cores e aparência
│   └── painel.js               Busca /painel/alunos e desenha a tabela
└── src/
    ├── Config/
    │   ├── Database.js         Abre o banco e cria as 5 tabelas
    │   └── regras.js           Frequência mínima (75%) e médias (7 e 5): mude os números aqui
    ├── Routes/                 URL + método HTTP  ->  função do controller
    ├── Controller/             Recebe req, chama o service, devolve res
    ├── Service/                Validação e regras de negócio
    ├── Repository/             SQL (único lugar que fala com o banco)
    ├── Util/                   erro-http.js e responder-erro.js (tratamento de erros)
    └── seed.js                 Dados de exemplo
```

Caminho de uma requisição: **Thunder Client → Routes → Controller → Service → Repository → banco**, e a resposta volta pelo mesmo caminho. Para cada entidade (`turma`, `aluno`, `disciplina`, `presenca`, `avaliacao`) há um arquivo em cada pasta com o mesmo nome (ex.: `aluno-routes.js`, `aluno-controller.js`, `aluno-service.js`, `aluno-repository.js`). `painel` é igual, só que somente leitura.

## Banco de dados (5 tabelas)

| Tabela | Colunas | Observação |
|---|---|---|
| turma | id, nome | nome é único |
| aluno | id, nome, matricula, turma_id | matrícula única; turma_id aponta para turma |
| disciplina | id, nome, turma_id | pertence a uma turma |
| presenca | id, aluno_id, disciplina_id, data, presente | presente: 1 = veio, 0 = faltou; um registro por aluno, disciplina e dia |
| avaliacao | id, aluno_id, disciplina_id, titulo, nota | nota de 0 a 10 |

## Rotas

Todas as entidades (`/turma`, `/aluno`, `/disciplina`, `/presenca`, `/avaliacao`) têm:

| Método | URL | O que faz | Status de sucesso |
|---|---|---|---|
| POST | `/aluno` | cadastrar | 201 |
| GET | `/aluno` | listar todos | 200 |
| GET | `/aluno/1` | buscar um | 200 |
| PUT | `/aluno/1` | alterar (envie todos os campos) | 200 |
| DELETE | `/aluno/1` | excluir | 200 |

Painel: `GET /painel/alunos` (todos) e `GET /painel/alunos?turma_id=1` (uma turma).

## Corpo (JSON) de cada cadastro

Os nomes dos campos são **minúsculos** e devem ser iguais aos abaixo.

```json
// POST /turma
{ "nome": "1º Ano A" }

// POST /aluno   (turma_id = id de uma turma já cadastrada)
{ "nome": "Ana Souza", "matricula": "2026001", "turma_id": 1 }

// POST /disciplina
{ "nome": "Matemática", "turma_id": 1 }

// POST /presenca   (presente: 1 = veio, 0 = faltou; data: AAAA-MM-DD)
{ "aluno_id": 1, "disciplina_id": 1, "data": "2026-03-10", "presente": 0 }

// POST /avaliacao
{ "aluno_id": 1, "disciplina_id": 1, "titulo": "Prova 1", "nota": 8.5 }
```

**Ordem de cadastro** (por causa das chaves estrangeiras): turma, depois aluno e disciplina, depois presença e avaliação.

## Regras do painel

- **% de presença** = (aulas − faltas) ÷ aulas × 100
- **Alerta** quando a % de presença fica abaixo de 75
- **Situação**: sem notas = "Sem notas"; abaixo da frequência mínima = "Reprovado por falta"; média ≥ 7 = "Aprovado"; média ≥ 5 = "Recuperação"; abaixo disso = "Reprovado"

Para mudar os números, edite `src/Config/regras.js` (linhas 2 a 4) e reinicie o servidor.

## Trabalhos futuros (fora da versão 1)

Login de professor e de secretaria, cadastro de responsáveis, boletim em PDF, vários anos letivos.
