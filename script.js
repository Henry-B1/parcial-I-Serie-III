const tituloElemento = document.getElementById("titulo-figura");
const resultado1Elemento = document.getElementById("resultado1");
const resultado2Elemento = document.getElementById("resultado2");
const resultadoVectorElemento = document.getElementById("resultado-vector");

function limpiarResultados() {
    tituloElemento.innerHTML = "";
    resultado1Elemento.innerHTML = "";
    resultado2Elemento.innerHTML = "";
    resultadoVectorElemento.innerHTML = "";
}

function calcularCuadrado() {
    limpiarResultados();
    const lado = Number(prompt("Ingrese el lado del cuadrado:"));
    if (lado > 0) {
        tituloElemento.innerHTML = "Cuadrado";
        resultado1Elemento.innerHTML = "Área: " + (lado * lado);
        resultado2Elemento.innerHTML = "Perímetro: " + (4 * lado);
    } else {
        alert("Valor no válido.");
    }
}

function calcularRectangulo() {
    limpiarResultados();
    const base = Number(prompt("Ingrese la base del rectángulo:"));
    const altura = Number(prompt("Ingrese la altura del rectángulo:"));
    if (base > 0 && altura > 0) {
        tituloElemento.innerHTML = "Rectángulo";
        resultado1Elemento.innerHTML = "Área: " + (base * altura);
        resultado2Elemento.innerHTML = "Perímetro: " + (2 * (base + altura));
    } else {
        alert("Valores no válidos.");
    }
}

function calcularTriangulo() {
    limpiarResultados();
    const base = Number(prompt("Ingrese la base del triángulo:"));
    const altura = Number(prompt("Ingrese la altura del triángulo:"));
    if (base > 0 && altura > 0) {
        tituloElemento.innerHTML = "Triángulo";
        resultado1Elemento.innerHTML = "Área: " + ((base * altura) / 2);
    } else {
        alert("Valores no válidos.");
    }
}

function calcularEsfera() {
    limpiarResultados();
    const radio = Number(prompt("Ingrese el radio de la esfera:"));
    if (radio > 0) {
        tituloElemento.innerHTML = "Esfera";
        const area = 4 * Math.PI * Math.pow(radio, 2);
        resultado1Elemento.innerHTML = "Área: " + area.toFixed(2);
    } else {
        alert("Valor no válido.");
    }
}

function invertirVector() {
    limpiarResultados();
    const vector = [];
    for (let i = 0; i < 10; i++) {
        const num = Number(prompt(`Ingrese el número ${i + 1} de 10:`));
        vector.push(isNaN(num) ? 0 : num);
    }
    tituloElemento.innerHTML = "Vector";
    resultadoVectorElemento.innerHTML = vector.reverse().join(" ");
}
