const fs = require('fs');

const despesas = [
    { nome: "Internet", valor: 100 },
    { nome: "Energia", valor: 250 }
];

fs.writeFileSync(
    'despesas.json',
    JSON.stringify(despesas, null, 2)
);

console.log("Relatório salvo!");