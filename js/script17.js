function mediaIdade(){
    // Lê os dados da primeira pessoa
let nome1 = prompt("Digite o nome da primeira pessoa:");
let idade1 = parseInt(prompt("Digite a idade de " + nome1 + ":"));

// Lê os dados da segunda pessoa
let nome2 = prompt("Digite o nome da segunda pessoa:");
let idade2 = parseInt(prompt("Digite a idade de " + nome2 + ":"));

// Lê os dados da terceira pessoa
let nome3 = prompt("Digite o nome da terceira pessoa:");
let idade3 = parseInt(prompt("Digite a idade de " + nome3 + ":"));

// Verifica se todas as idades são válidas
if (!isNaN(idade1) && !isNaN(idade2) && !isNaN(idade3)) {
  let media = (idade1 + idade2 + idade3) / 3;
  alert("A média das idades de " + nome1 + ", " + nome2 + " e " + nome3 + " é: " + media.toFixed(2));
} else {
  alert("Por favor, digite idades válidas para todas as pessoas.");
}

}