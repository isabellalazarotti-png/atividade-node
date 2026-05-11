const http = require('http');
const url = require('url');

const servidor = http.createServer((req, res) => {

    const dados = url.parse(req.url, true);

    if (dados.pathname === '/saudacao') {

        const nome = dados.query.nome;

        res.end(`Olá, ${nome}, seu saldo é R$ 0,00`);

    } else {

        res.end("Rota não encontrada");

    }

});

servidor.listen(3000);

console.log("Servidor rodando...");