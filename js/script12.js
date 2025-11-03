function mostraNota(){
// Solicita as três notas do aluno
let nota1 = parseFloat(prompt("Digite a primeira nota:"));
let nota2 = parseFloat(prompt("Digite a segunda nota:"));
let nota3 = parseFloat(prompt("Digite a terceira nota:"));

// Calcula a média aritmética
let media = (nota1 + nota2 + nota3) / 3;

// Exibe o resultado
alert("A média do aluno é: " + media.toFixed(2));
}