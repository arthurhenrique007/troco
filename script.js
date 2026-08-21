function calcularTroco() {
    let preco = Number(document.querySelector("#preco").value);
    let quantidade = Number(document.querySelector("#quantidade").value);
    let dinheiro = Number(document.querySelector("#dinheiro").value);

    let total = preco * quantidade;
    let resultado = document.querySelector("#resultado");

    if (dinheiro >= total) {
        let troco = dinheiro - total;
        resultado.innerHTML = "TROCO = " + troco.toFixed(2);
    } else {
        let falta = total - dinheiro;
        resultado.innerHTML = "DINHEIRO INSUFICIENTE. FALTAM " + falta.toFixed(2) + " REAIS";
    }
}