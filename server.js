const express = require("express");

const app = express();

const PORT = 8083;

app.listen(PORT, ()=>{
    console.log(`Iniciando Projeto de Servidor de Produtos na porta: ${PORT}`);
});