// QUESTÃO 1 – CONTROLE DE ACESSOS
// Um sistema registrou os acessos ao site: [10,5,8,12,7]
// Mostre todos os valores no console e calcule o total de acessos.

// let acessos = [10,5,8,12,7]
// let soma = 0;

// for (let num of acessos) {
// console.log("Acessos: " + num)
// soma += num;
// }

// console.log("Acessos Totais: " + soma)

// QUESTÃO 2 – DESCONTO
// Crie uma função que receba um valor e retorne o valor com 20% de desconto.

// function desconto(valor) {
//     let desconto = valor * 0.20;
//     let total = valor - desconto;

//     return total
// }

// console.log(desconto(10000))

// QUESTÃO 3 – USUÁRIO
// Dado o objeto: nome: "João", idade: 30, cidade: "Porto Alegre"
// Mostre no console: Usuário João mora em Porto Alegre

// const usuario = {
//     nome: "João",
//     idade: 30,
//     cidade: "Porto Alegre"
// }

// console.log("Usuário " + usuario.nome + " mora em " + usuario.cidade)

// QUESTÃO 4 – LISTA
// Dado o array: ["Lucas","Mariana","Pedro","Fernanda","Rafael"]
// Mostre o primeiro e o último elemento.

// let lista = ["Lucas","Mariana","Pedro","Fernanda","Rafael"]

// let primeiro = lista[0]
// let ultimo = lista[lista.length - 1]

// console.log("Primeiro: " + primeiro + " | Ultimo: " + ultimo)

// QUESTÃO 5 – BOTÃO
// Crie um botão que ao clicar mostre no console: Operação realizada com sucesso

// let botao = document.getElementById("btn")

// botao.addEventListener("click", mostrarMensagem)

// function mostrarMensagem() {
//     console.log("Operação realizada com sucesso")
// }

// QUESTÃO 6 – FILTRO
// Dado o array: [50,120,300,80,200,30]
// Mostre apenas os valores maiores que 100.

// let filtro = [50,120,300,80,200,30]

// for (let num of filtro) {
//     if (num > 100) {
//         console.log(num)
//     }
// }

// QUESTÃO 7 – TOTAL
// Dado o array: [500,200,150,100]
// Crie uma função que retorne o total dos valores.

// let numeros = [500,200,150,100]

// function total() {
//     let soma = 0;

//     for (let num of numeros) {
//         soma += num
//     }
//     return soma
// }

// console.log(total())

// QUESTÃO 8 – NOTAS
// Dado:
// {nome:"Lucas",nota:6}
// {nome:"Mariana",nota:9}
// {nome:"Pedro",nota:7}
// {nome:"Fernanda",nota:5}
// Mostre apenas quem tem nota maior ou igual a 7.

// const alunos = [
//     {nome:"Lucas",nota:6},
// {nome:"Mariana",nota:9},
// {nome:"Pedro",nota:7},
// {nome:"Fernanda",nota:5}
// ]

// for (let num of alunos) {
//     if (num.nota >= 7) {
//         console.log(num.nome)
//     }
// }

// QUESTÃO 9 – INPUT
// Crie um input e um botão.
// Ao clicar, mostrar um alert com: Valor digitado: X

// let botao = document.getElementById("btn")
// let entrada = document.getElementById("entrada")

// botao.addEventListener("click", mostrarAlert)

// function mostrarAlert() {
//     alert("Valor digitado: " + entrada.value)
// }

// QUESTÃO 10 – DOBRO
// Dado o array: [2,4,6,8]
// Crie um novo array com os valores dobrados.

let numeros = [2,4,6,8]
let dobro = []

for (let i = 0; i < numeros.length; i++) {
    dobro[i] = numeros[i] * 2
}

console.log(dobro)