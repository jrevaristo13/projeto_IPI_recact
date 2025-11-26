const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let itens = [];
let proximoId = 1;

app.get("/", (req, res) => {
  res.send("API da IPI funcionando!");
});

app.get("/itens", (req, res) => {
  res.json(itens);
});

app.post("/itens", (req, res) => {
  const { nome } = req.body;

  if (!nome || !nome.toString().trim()) {
    return res.status(400).json({ erro: "Nome obrigatório" });
  }

  const novoItem = { id: proximoId++, nome };
  itens.push(novoItem);

  res.json({ mensagem: "Item criado!", item: novoItem });
});

app.delete("/itens/:id", (req, res) => {
  const id = Number(req.params.id);
  const antes = itens.length;

  itens = itens.filter(i => i.id !== id);

  if (itens.length === antes) {
    return res.status(404).json({ erro: "Item não encontrado" });
  }

  res.json({ mensagem: "Item deletado", id });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));