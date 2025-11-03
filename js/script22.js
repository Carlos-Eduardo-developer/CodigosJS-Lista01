// Exemplo de desvio condicional simples

// let idade = parseInt(prompt("Digite a sua idade em anos :"))

// if (idade<18){
// alert("Não pode entrar na balada")
// }


// let idade = parseInt(prompt("Digite a sua idade em anos :"))

// if (idade<18){
// alert("Não pode entrar na balada")
// }else {
// alert("Pode entrar na balada")
// }


let idade = parseInt(prompt("Digite a sua idade em anos :"))

if (idade < 16) {
    alert("Não pode votar")
} else {
    if (idade < 18) {
        alert("voto opcional")
    } else {
        alert("Pode votar")
    }

}