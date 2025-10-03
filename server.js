const express = require("express");

const app = express();

//Define o número da porta onde o servidor vai escutar requisições
const PORT = 8083;

// Inicia o servidor, que fica "escutando" na porta definida
// SEMPRE a última linha do código
app.listen(PORT, ()=>{
    console.log(`Servidor de Pedidos rodando na porta: ${PORT}`);
});