const fs = require('fs');

if (!fs.existsSync('seguranca.key')) {

    throw new Error(
        "ERRO CRÍTICO: Arquivo de segurança não encontrado!"
    );
}

console.log("Arquivo encontrado.");