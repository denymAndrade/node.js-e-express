const operacoes = require("./operacoes.js");

/* Primeira parte da Atividade 
const resultadoSoma = operacoes.somar(10, 5);
const resultadoSubtracao = operacoes.subtrair(10, 5);
const resultadoMultiplicacao = operacoes.multiplicar(10, 5);
const resultadoDivisao = operacoes.dividir(10, 5);

console.log("Resultado da soma:", resultadoSoma);
console.log("Resultado da subtração:", resultadoSubtracao);
console.log("Resultado da multiplicação:", operacoes.multiplicar(10, 5));
console.log("Resultado da divisão:", operacoes.dividir(10, 5)); */

const operacao = require("./operacoes.js");
const { format } = require("date-fns");

const resultadoSoma = operacao.somar(10, 5);
const resultadoSubtracao = operacao.subtrair(10, 5);
const resultadoMultiplicacao = operacao.multiplicar(10, 5);
const resultadoDivisao = operacao.dividir(10, 5);

console.log("Resultado da soma:", resultadoSoma);
console.log("Resultado da subtração:", resultadoSubtracao);
console.log("Resultado da multiplicação:", resultadoMultiplicacao);
console.log("Resultado da divisão:", resultadoDivisao);
const dataAtualFormatada = format(new Date(), "dd/MM/yyyy HH:mm:ss");
console.log("Data e hora atual:", dataAtualFormatada);
