const express = require('express');
const app = express();
const port = 80; 
const saudacoes = ["Olá!", "Bem-vindo(a)!", "E aí!", "Saudações!", "Que bom te ver!"];

// MUDANÇA: Usamos a rota raiz para o serviço.
app.get('/', (req, res) => {
  const saudacao = saudacoes[Math.floor(Math.random() * saudacoes.length)];
  res.json({ saudacao: saudacao }); 
});

app.listen(port, () => {
  console.log(`Servidor de Saudações rodando na porta ${port}`);
});
