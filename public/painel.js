const tabela = document.getElementById("tabela");
const mensagem = document.getElementById("mensagem");
const filtroTurma = document.getElementById("filtroTurma");

async function buscarJson(url) {
  const resposta = await fetch(url);
  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.erro + " (" + dados.onde + ")");
  }
  return dados;
}

async function carregarTurmas() {
  const turmas = await buscarJson("/turma");
  for (const turma of turmas) {
    const opcao = document.createElement("option");
    opcao.value = turma.id;
    opcao.textContent = turma.nome;
    filtroTurma.appendChild(opcao);
  }
}

function classeSituacao(situacao) {
  if (situacao === "Aprovado") return "aprovado";
  if (situacao === "Recuperação") return "recuperacao";
  if (situacao === "Sem notas") return "semnotas";
  return "reprovado";
}

async function carregarPainel() {
  mensagem.textContent = "";
  tabela.innerHTML = "";
  try {
    const turmaId = filtroTurma.value;
    const url = turmaId ? "/painel/alunos?turma_id=" + turmaId : "/painel/alunos";
    const alunos = await buscarJson(url);

    if (alunos.length === 0) {
      mensagem.textContent = "Nenhum aluno cadastrado ainda. Rode 'npm run seed' para criar dados de exemplo.";
      return;
    }

    for (const aluno of alunos) {
      const linha = document.createElement("tr");
      const percentual = aluno.percentual_presenca === null ? "-" : aluno.percentual_presenca + "%";
      const media = aluno.media === null ? "-" : aluno.media;

      const colunas = [
        { texto: aluno.nome },
        { texto: aluno.matricula },
        { texto: aluno.turma },
        { texto: aluno.total_aulas, classe: "numero" },
        { texto: aluno.faltas, classe: "numero" },
        { texto: percentual + (aluno.alerta_frequencia ? " ⚠" : ""), classe: "numero " + (aluno.alerta_frequencia ? "alerta" : "") },
        { texto: media, classe: "numero" },
        { texto: aluno.situacao, classe: "situacao " + classeSituacao(aluno.situacao) },
      ];
      for (const coluna of colunas) {
        const celula = document.createElement("td");
        celula.textContent = coluna.texto;
        if (coluna.classe) celula.className = coluna.classe;
        linha.appendChild(celula);
      }
      tabela.appendChild(linha);
    }
  } catch (error) {
    mensagem.textContent = "Erro ao carregar o painel: " + error.message;
  }
}

filtroTurma.addEventListener("change", carregarPainel);

carregarTurmas().then(carregarPainel).catch((error) => {
  mensagem.textContent = "Erro ao conectar com a API: " + error.message + ". O servidor está rodando (npm start)?";
});
