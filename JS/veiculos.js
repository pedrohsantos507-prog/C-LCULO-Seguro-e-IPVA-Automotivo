const formVeiculo = document.getElementById('form-veiculo');
const listaVeiculos = document.getElementById('lista-veiculos');

const listaDeVeiculosCadastrados = [];

formVeiculo.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const marca = document.getElementById('marca').value;
    const modelo = document.getElementById('modelo').value;
    const placa = document.getElementById('placa').value.toUpperCase();
    const ano = parseInt(document.getElementById('ano').value);
    const valor = parseFloat(document.getElementById('valor').value);
    const combustivel = document.querySelector('input[name="combustivel"]:checked').value;

    const calculos = calcularTaxasVeiculo(valor, ano, combustivel);

    const novoVeiculo = {
        marca,
        modelo,
        placa,
        ano,
        ...calculos 
    };

    listaDeVeiculosCadastrados.push(novoVeiculo);
    adicionarNaTabela(novoVeiculo);

    formVeiculo.reset();
});


function adicionarNaTabela(veiculo) {
    const tr = document.createElement('tr');

    const exibicaoIpva = veiculo.isentoIpva 
        ? `<span class="isento">Isento</span>` 
        : `R$ ${veiculo.valorIpva.toFixed(2)}`;

    tr.innerHTML = `
        <td><strong>${veiculo.placa}</strong></td>
        <td>${veiculo.marca} / ${veiculo.modelo}</td>
        <td>${veiculo.idade} anos</td>
        <td>R$ ${veiculo.valorSeguro.toFixed(2)}</td>
        <td>${exibicaoIpva}</td>
        <td><strong>R$ ${veiculo.valorFinal.toFixed(2)}</strong></td>
    `;

    listaVeiculos.appendChild(tr);
}