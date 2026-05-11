const http = require('http');

let saldo = 500;

const servidor = http.createServer((req, res) => {

    if (req.url === '/saldo') {

        res.setHeader(
            'Content-Type',
            'application/json'
        );

        res.end(JSON.stringify({ saldo }));

    } else {

        res.end("Rota não encontrada");

    }

});

servidor.listen(3000);

console.log("Servidor rodando...");
