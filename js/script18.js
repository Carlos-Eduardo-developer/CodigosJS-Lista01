function metros(){
    // Solicita ao usuário um valor em metros
let metros = parseFloat(prompt("Digite um valor em metros:"));

// Verifica se o valor é válido
if (!isNaN(metros)) {
  let centimetros = metros * 100;
  let milimetros = metros * 1000;

  alert(
    metros + " metro(s) equivalem a:\n" +
    centimetros + " centímetro(s)\n" +
    milimetros + " milímetro(s)"
  );
} else {
  alert("Por favor, digite um número válido.");
}

}