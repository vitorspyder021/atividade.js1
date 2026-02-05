//EX 1
let vendedor1 = prompt("Digite o nome do vendedor: ")
let salario1 = Number(prompt("Digite o salário desse vendedor: "))
let venda1 = Number(prompt("Digite o valor da venda: "))

let resultado = salario1+ venda1 * 0.15

alert(`Resultado = ${resultado}`)

//EX 2

let codigo1 = Number(prompt("Digite o códido da primeira peça: "))
let quant1 = Number(prompt("Qual foi a quantidade de peças: "))
let preco1 = Number(prompt("Valor da primeira peça: "))

let codigo2 = Number(prompt("Digite o códido da segunda peça: "))
let quant2 = Number(prompt("Qual foi a quantidade de peças: "))
let preco2 = Number(prompt("Valor da segunda peça: "))

let compra1 = quant1 * preco1
let compra2 = quant2 * preco2

let compraTotal = compra1 + compra2

alert(`Valor da compra: ${compraTotal}`)

//EX 3

let distancia = Number(prompt("Distância percorrida em km: "))
let combustivelGasto = Number(prompt("Combustivel gasto no caminho: "))

let consumoMedio = combustivelGasto / distancia

alert(`Consumo médio = ${consumoMedio} Km/l`)

//EX 4

let valorA = Number(prompt("Digite o valor de A: "))
let valorB = Number(prompt("Digite o valor de B: "))
let valorC = Number(prompt("Digite o valor de C: "))

let delta = valorB * valorB - 4 * valorA * valorC

if (valorA === 0 || delta < 0) {
    alert("Impossivel calcular")
} else {

let raiz1 = (-valorB + Math.sqrt(delta)) / (2 * valorA)
let raiz2 = (-valorB - Math.sqrt(delta)) / (2 * valorA)

alert(`Raiz 1= ${raiz1}`)
alert(`Raiz 2= ${raiz2}`)
}

//Esse eu pedi ajuda pro chat Marcio 