function imc(){
    // Lê o peso em kg
let peso = parseFloat(prompt("Digite o seu peso em kg (ex: 70.5):"));

// Lê a altura em metros
let altura = parseFloat(prompt("Digite a sua altura em metros (ex: 1.75):"));

// Verifica se os valores são válidos
if (!isNaN(peso) && !isNaN(altura) && altura > 0) {
  let imc = peso / (altura * altura);
  alert("Seu IMC é: " + imc.toFixed(2));
} else {
  alert("Por favor, digite valores válidos para peso e altura.");
}

}