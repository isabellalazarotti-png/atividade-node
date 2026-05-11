const usuario = process.argv[2];
const senha = process.argv[3];

if (usuario === "admin" && senha === "1234") {
    console.log("Acesso autorizado");
} else {
    console.log("Acesso negado");
}