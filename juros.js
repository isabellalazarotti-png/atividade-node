const capital = Number(process.argv[2]);
const taxa = Number(process.argv[3]);
const tempo = Number(process.argv[4]);

const montante = capital * (1 + (taxa / 100) * tempo);

console.log("Montante final: R$", montante.toFixed(2));