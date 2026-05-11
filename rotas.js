const http = require('http');

const contas = [
    { nome: "Conta Corrente" },
    { nome: "Poupança" }
];

const servidor = http.createServer((req, res) => {

    if (req.url === '/status') {

        res.end("Servidor Online");

    } 
    
    else if (req.url === '/contas') {

        res.setHeader(
            'Content-Type',
            'application/json'
        );

        res.end(JSON.stringify(contas));

    } 
    
    else {

        res.end("Rota não encontrada");
    }
});

servidor.listen(3000);

console.log("Servidor rodando...");