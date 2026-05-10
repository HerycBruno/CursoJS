// Abre uma caixa perguntando ao usuário um número
// O Number() transforma o valor digitado em número
const numero = Number(prompt("Digite um número:"));

// Pega o elemento HTML que possui o id "numero_titulo"
const numeroTitulo = document.getElementById('numero_titulo');

// Pega o elemento HTML que possui o id "texto"
const texto = document.getElementById('texto');

// Coloca o número digitado dentro do elemento "numero_titulo"
numeroTitulo.innerHTML = numero;

// Limpa qualquer conteúdo anterior dentro do elemento "texto"
texto.innerHTML = "";

// Adiciona um parágrafo mostrando a raiz quadrada do número
// ** significa potência
// 0.5 é a mesma coisa que raiz quadrada
texto.innerHTML += `<p>Raiz quadrada: ${(numero ** 0.5).toFixed(2)}.</p>`;

// Verifica se o número é inteiro
// Number.isInteger() retorna true ou false
texto.innerHTML += `<p>${numero} é inteiro: ${Number.isInteger(numero)}</p>`;

// Arredonda o número para baixo
// Math.floor() remove a parte decimal
texto.innerHTML += `<p>Arredondando para baixo: ${Math.floor(numero)}.</p>`;

// Arredonda o número para cima
// Math.ceil() sempre sobe para o próximo número inteiro
texto.innerHTML += `<p>Arredondando para cima: ${Math.ceil(numero)}.</p>`;

// Mostra o número com 2 casas decimais
// toFixed(2) força aparecer duas casas após a vírgula
texto.innerHTML += `<p>Com duas casas decimais: ${numero.toFixed(2)}.</p>`;