const transacoes = [
    { tipo: 'entrada', valor: 100 },
    { tipo: 'saida', valor: 50 },
    { tipo: 'entrada', valor: 200 }
];

function filtrarEntradas(lista) {

    return lista.filter(
        transacao => transacao.tipo === 'entrada'
    );
}

console.log(filtrarEntradas(transacoes));