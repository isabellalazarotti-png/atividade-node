const fs = require('fs');

const dados = fs.readFileSync('config.json', 'utf-8');

const config = JSON.parse(dados);

console.log(`Bem-vindo à ${config.empresa}!`);
console.log(`Moeda padrão: ${config.moeda}`);