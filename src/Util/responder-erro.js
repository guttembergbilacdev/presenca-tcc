export default function responderErro(res, error, arquivo) {
  let status = error.status || 500;
  let mensagem = error.message;

  if (mensagem.includes("UNIQUE constraint failed")) {
    status = 409;
    mensagem = "Já existe um registro com esse valor único (ex.: nome de turma, matrícula ou presença repetida no mesmo dia).";
  } else if (mensagem.includes("FOREIGN KEY constraint failed")) {
    status = 409;
    mensagem = "Referência inválida: o id informado não existe, ou o registro não pode ser excluído porque outros dados dependem dele.";
  }

  console.error(`[ERRO ${status}] ${arquivo} -> ${error.message}`);
  if (status === 500) {
    console.error(error.stack);
  }

  res.status(status).json({ erro: mensagem, onde: arquivo });
}
