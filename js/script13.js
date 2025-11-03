function inteiro(){
// Solicita ao usuário um número inteiro
let numero = parseInt(prompt("Digite um número inteiro:"));

// Verifica se o valor inserido é um número válido
if (!isNaN(numero)) {
  let dobro = numero * 2;
  alert("O dobro de " + numero + " é " + dobro);
} else {
  alert("Por favor, digite um número inteiro válido.");
}
}