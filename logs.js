const fs = require('fs');

const mensagem = `Sistema acessado em ${new Date()}\n`;

fs.appendFileSync('log.txt', mensagem);

console.log("Log salvo!");