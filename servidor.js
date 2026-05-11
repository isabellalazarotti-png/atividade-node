const http = require('http');

const servidor = http.createServer((req, res) => {

    res.end("Bem-vindo à FinTech Flow");

});

servidor.listen(3000);

console.log("Servidor rodando em localhost:3000");