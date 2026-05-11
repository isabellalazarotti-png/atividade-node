const fs = require('fs');

fs.copyFileSync('extrato.csv', 'extrato_backup.csv');

console.log("Backup criado!");