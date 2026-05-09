const nome = "Heryc";
const sobrenome = "Reis";
const idade = 20;
const peso = 73;
const alturaEmM = 1.85;

let imc; // peso / altura * altura
let anoNascimento;

//template strings

imc = peso / (alturaEmM * alturaEmM);
anoNascimento = 2026 - idade;

console.log(nome, sobrenome, "tem", idade, "anos pesa", peso, "kg");
console.log("tem", alturaEmM, "de altura e seu IMC é de", imc);
console.log(nome, "nasceu em", anoNascimento);
