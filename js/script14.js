function real(){
// Lê um número real do usuário
let numero = parseFloat(prompt("Digite um número real:"));

// Verifica se é um número válido
if (!isNaN(numero)) {
  let parteInteira = Math.trunc(numero); // Retorna a parte inteira, descartando os decimais
  alert("A parte inteira de " + numero + " é " + parteInteira);
} else {
  alert("Por favor, digite um número real válido.");
}
}
