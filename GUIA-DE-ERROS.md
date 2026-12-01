# Guia de erros: onde olhar e o que mudar

## Como achar o erro em 3 passos

1. **Olhe o terminal do `npm start`.** Todo erro aparece lá no formato:
   `[ERRO 400] Controller/aluno-controller.js -> mensagem do erro`
   O arquivo citado é o **controller** da requisição. A mensagem diz o motivo.
2. **Olhe a resposta no Thunder Client.** Ela traz `"erro"` (o motivo) e `"onde"` (o arquivo).
3. **Se for erro 500**, o terminal mostra também uma linha como
   `at ... src/Repository/aluno-repository.js:16:9`. Esse é o **arquivo : linha : coluna** do problema.

## O número do status diz de quem é o erro

| Status | Significa | De quem é o problema | Onde corrigir |
|---|---|---|---|
| 400 | Dado enviado errado ou faltando | Do JSON enviado | Body do Thunder Client; regras em `src/Service/<entidade>-service.js` (função `validar...`, no início do arquivo) |
| 404 | Registro ou rota não existe | Do id ou da URL | Conferir o id (GET na lista) e a URL |
| 409 | Valor repetido ou referência inválida | Dos dados | Trocar o valor repetido ou cadastrar o item que falta antes |
| 500 | Erro inesperado no código | Do código | Ler a linha do terminal e abrir o arquivo indicado |

## Tabela de sintomas

| O que aparece | Causa provável | Arquivo (linha) | O que fazer |
|---|---|---|---|
| Thunder Client: "Connection was forcibly closed" ou PowerShell: "Impossível conectar-se ao servidor remoto" | Servidor parado ou caiu | Terminal do `npm start` | Veja o erro vermelho no terminal; corrija o arquivo/linha que ele cita; rode `npm start` de novo |
| `ReferenceError: err is not defined` | O `if` usa um nome diferente do parâmetro do callback | `src/Repository/<entidade>-repository.js`, dentro de `function (error) {...}` | Use o **mesmo nome** no parâmetro e no `if`. Ex.: `function (error) { if (error) ...` |
| Thunder Client fica em "Processing..." para sempre | Algum caminho não responde: falta `resolve(...)` no repository ou `res.json(...)` no controller | `src/Repository/<entidade>-repository.js` (`resolve`/`reject`) e `src/Controller/<entidade>-controller.js` | Confira que o sucesso chama `resolve` e `res.status(...).json(...)`, e o erro chama `reject` e `responderErro(...)` |
| `Cannot POST /aluno` ou `{"erro":"Rota não encontrada..."}` (404) | Rota não registrada ou URL errada | `src/Routes/<entidade>-routes.js` e `src/Routes/index.js` | Confira a URL (singular: `/aluno`, não `/alunos`) e se a rota tem `router.use(...)` em `index.js` |
| 400 "O campo 'x' é obrigatório..." | Nome do campo errado, com maiúscula ou ausente | Body do Thunder Client | Use os nomes minúsculos do README (`nome`, `matricula`, `turma_id`...) |
| 400 "JSON inválido no Body" | Vírgula ou aspas faltando no JSON | Body do Thunder Client | Clique em **Format** no Thunder Client e corrija o trecho destacado |
| Body chega vazio (`req.body` undefined) | Falta `express.json()` ou o corpo não está como JSON | `index.js` (linha 11) e aba Body do Thunder Client | Mantenha `app.use(express.json())` **antes** das rotas e escolha Body → **JSON** |
| 409 "Já existe um registro com esse valor único" | Turma, matrícula ou presença (mesmo aluno, disciplina e dia) repetida | Dados enviados | Troque o valor ou use PUT para alterar o registro existente |
| 409 "Referência inválida..." ao cadastrar | `turma_id`, `aluno_id` ou `disciplina_id` não existe | Dados enviados | Liste (`GET /turma`, `GET /aluno`...) e use um id existente |
| 409 "Referência inválida..." ao excluir | Ainda existem dados ligados (ex.: turma com alunos) | Regra do banco (`src/Config/Database.js`, linha 22) | Exclua primeiro os dados que dependem (presenças e notas, depois aluno, depois turma) |
| `SQLITE_ERROR: no such table` ou `no such column` | Banco antigo, criado antes de uma mudança nas tabelas | `src/Config/Database.js` (linhas 25 a 78) | Pare o servidor, apague `database.sqlite`, rode `npm start` (e `npm run seed` se quiser os exemplos) |
| `SQLITE_ERROR: ... syntax error` | SQL escrito errado | `src/Repository/<entidade>-repository.js` (strings SQL) | Confira vírgulas, nomes de colunas e número de `?` = número de valores no array |
| `Cannot find module` ou `ERR_MODULE_NOT_FOUND` | Dependências não instaladas, ou caminho do `import` errado (falta `.js`) | `import` no topo do arquivo citado | Rode `npm install`; nos imports sempre termine com `.js` |
| `EADDRINUSE: address already in use :::3000` | Já existe um servidor rodando na porta 3000 | Terminal | Feche o outro terminal com `Ctrl + C` ou mude a porta: `$env:PORT=3001; npm start` |
| Painel abre mas a tabela está vazia | Banco sem alunos | Banco | Rode `npm run seed` ou cadastre turma e alunos |
| Painel mostra situação "errada" | Regra de média/frequência | `src/Config/regras.js` (linhas 2 a 4) e `src/Service/painel-service.js` (linhas 16 a 36) | Ajuste os números em `regras.js`; reinicie o servidor |
| Painel mostra "Erro ao conectar com a API" | Servidor parado | Terminal | Rode `npm start` |

## Depois de qualquer correção

1. Salve o arquivo (`Ctrl + S`) e espere o "Salvando..." sumir.
2. No terminal do servidor: `Ctrl + C` e depois `npm start` (o Node não recarrega sozinho; com `npm run dev` ele reinicia ao salvar).
3. Envie a requisição de novo.

## Perguntas que a banca pode fazer

**"Se eu cadastrar um aluno sem matrícula, o que acontece?"**
O service recusa antes de chegar ao banco: status 400 com a mensagem "O campo 'matricula' ... é obrigatório". A regra está em `src/Service/aluno-service.js`, função `validaraluno`.

**"E se eu cadastrar a mesma presença duas vezes?"**
O banco recusa por causa do `UNIQUE (aluno_id, disciplina_id, data)` em `src/Config/Database.js`; a resposta é 409 explicando o motivo.

**"E se eu apagar uma turma que tem alunos?"**
O banco bloqueia (chave estrangeira) e a resposta é 409. Isso protege os dados contra registros órfãos.

**"Como muda a regra de aprovação?"**
Só os números de `src/Config/regras.js`. O painel inteiro se ajusta.

**"Onde está o SQL?"**
Só nos arquivos de `src/repository` e em `src/Config/Database.js`. Nas outras camadas não há SQL.
