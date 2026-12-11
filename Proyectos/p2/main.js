document.getElementById("texto").textContent = "Calculadora en JavaScript con las cuatro operaciones básicas.";

document.getElementById("formulario").addEventListener("submit", (e) => {
    e.preventDefault();
    const n1 = parseFloat(document.getElementById("numero1").value);
    const n2 = parseFloat(document.getElementById("numero2").value);
    const operacion = document.getElementById("operacion").value;
    const caja = document.getElementById("caja");
    const res = document.getElementById("resultado");
    let resultado;

    switch (operacion) {
        case "1": resultado = n1 + n2; break;
        case "2": resultado = n1 - n2; break;
        case "3": resultado = n1 * n2; break;
        case "4": resultado = n2 === 0 ? null : n1 / n2; break;
    }

    if (resultado === null) {
        caja.classList.add("error");
        res.textContent = "No se puede dividir entre cero";
    } else {
        caja.classList.remove("error");
        res.textContent = +resultado.toFixed(10);
    }
});
