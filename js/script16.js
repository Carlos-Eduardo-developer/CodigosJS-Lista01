function preco(){
    // Lê o nome do produto
let nomeProduto = prompt("Digite o nome do produto:");

// Lê o preço do produto
let preco = parseFloat(prompt("Digite o preço do produto:"));

// Verifica se o preço é válido
if (!isNaN(preco) && preco > 0) {
  let desconto = preco * 0.10;
  let precoComDesconto = preco - desconto;

  alert("Produto: " + nomeProduto + "\nPreço com 10% de desconto: R$ " + precoComDesconto.toFixed(2));
} else {
  alert("Por favor, digite um preço válido.");
}
}