let precos = [16, 14, 20];
let quantidades = [0, 0, 0];

function alterarQtd(index, valor) {
    quantidades[index] += valor;

    if (quantidades[index]<0) {
        quantidades[index] = 0;
    }
document.getElementById("qtd" + index).innerText = quantidades[index];
calcularTotal();
}
function calcularTotal() {
    let total= 0;

    for (let i = 0; i < precos.length; i++) {
        total += precos[i] * quantidades[i];
    }
    document.getElementById("total").innerText = total;
}