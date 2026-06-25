function calcularTaxasVeiculo(valor, ano, combustivel) {
    const anoAtual = 2026; 
    const idade = anoAtual - ano;
    
    const valorSeguro = valor * 0.10;
    
    let valorIpva = 0;
    let isentoIpva = false;

    if (idade > 20) {
        isentoIpva = true;
    } else {
        const aliquotas = {
            gasolina: 0.20,
            etanol: 0.15,
            bi: 0.10,
            hibrido: 0.08,
            eletrico: 0.02
        };
        const aliquota = aliquotas[combustivel] || 0;
        valorIpva = valor * aliquota;
    }

    const valorFinal = valorSeguro + valorIpva;

    return {
        idade,
        valorSeguro,
        valorIpva,
        isentoIpva,
        valorFinal
    };
} 