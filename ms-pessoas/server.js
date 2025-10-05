const express = require('express');
const app = express();
const port = 80; 
const pessoas = ["Alice", "Bob", "Charlie", "Diana", "Eva", "Felipe"];

// MUDANÇA: Usamos a rota raiz para o serviço.
app.get('/', (req, res) => {
  const pessoa = pessoas[Math.floor(Math.random() * pessoas.length)];
  res.json({ pessoa: pessoa }); 
});

app.listen(port, () => {
  console.log(`Servidor de Pessoas rodando na porta ${port}`);
});
