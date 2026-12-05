function calcularCR(disciplinas) {
    let soma = 0, creditos = 0;
    for (const d of disciplinas) {
        soma += d.nota * d.creditos;
        creditos += d.creditos;
    }
    return (soma / creditos).toFixed(2);
}

calcularCR([
    { nota: 79, creditos: 4 },
    { nota: 68, creditos: 4 },
    { nota: 62, creditos: 4 },
    { nota: 70, creditos: 4 }
]); // "69.75"