import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import routes from "./src/Routes/index.js";
import "./src/Config/Database.js";

const app = express();

app.use(express.json());

const pasta = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(pasta, "public")));

app.use(routes);

app.use((req, res) => {
  res.status(404).json({ erro: `Rota não encontrada: ${req.method} ${req.originalUrl}`, onde: "index.js" });
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    console.error("[ERRO 400] index.js -> JSON inválido no Body:", error.message);
    return res.status(400).json({ erro: "JSON inválido no Body. Confira vírgulas e aspas.", onde: "index.js" });
  }
  console.error("[ERRO 500] index.js ->", error.stack);
  res.status(500).json({ erro: error.message, onde: "index.js" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
