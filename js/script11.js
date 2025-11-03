function circulo(){
// Lê a base e a altura
let base = parseFloat(prompt("Digite a base do círculo (diâmetro):"));
let altura = parseFloat(prompt("Digite a altura do círculo (diâmetro):"));

// Verifica se base e altura são iguais (para ser um círculo)
if (base !== altura) {
    alert("Erro: para um círculo, a base e a altura (diâmetro) devem ser iguais.");
} 

else {
    let raio = base / 2;   // Calcula o raio    
    let area = Math.PI * Math.pow(raio, 2);   // Calcula a área do círculo    
    alert("A área do círculo é: " + area.toFixed(2));   // Exibe o resultado
}
}
