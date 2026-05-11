const http = require('http');
const url = require('url');

let saldo = 1000;

const servidor = http.createServer((req, res) => {

    const dados = url.parse(req.url, true);

    if (dados.pathname === '/deposito') {

        const valor = Number(dados.query.valor);

        saldo += valor;

        res.end(`Novo saldo: R$ ${saldo}`);

    } else {

        res.end("Rota não encontrada");

    }

});

servidor.listen(3000);

console.log("Servidor rodando...");