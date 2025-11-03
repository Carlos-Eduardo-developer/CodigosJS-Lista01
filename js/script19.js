function hipotenusa(){
    // Lê a base do triângulo
let base = parseFloat(prompt("Digite o valor da base do triângulo (em unidades):"));

// Lê a altura do triângulo
let altura = parseFloat(prompt("Digite o valor da altura do triângulo (em unidades):"));

// Verifica se os valores são válidos
if (!isNaN(base) && !isNaN(altura) && base > 0 && altura > 0) {
  let hipotenusa = Math.sqrt((base ** 2) + (altura ** 2));
  alert("A hipotenusa do triângulo é: " + hipotenusa.toFixed(2));
} else {
  alert("Por favor, digite valores válidos para base e altura.");
}

}