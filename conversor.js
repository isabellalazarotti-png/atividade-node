const real = Number(process.argv[2]);

const taxaDolar = 5.20;

const dolar = real / taxaDolar;

console.log("Valor em dólar: US$", dolar.toFixed(2));