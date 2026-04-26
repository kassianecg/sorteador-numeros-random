// ============================================================
// SELEÇÃO DE ELEMENTOS
// ============================================================

// Seleciona os campos numéricos do formulário
// const quantity = document.getElementById("quantity")
// const from = document.getElementById("from")
// const to = document.getElementById("to")

// Seleciona o toggle de "não repetir número"
// const noRepeat = document.getElementById("no-repeat")

// Seleciona os botões de ação
// const btnSort = document.getElementById("btn-sort")
// const btnAgain = document.getElementById("btn-again")

// Seleciona as seções de formulário e resultado
// const formSection = document.getElementById("form-section")
// const resultSection = document.getElementById("result-section")

// Seleciona o container dos números sorteados e o texto da rodada
// const resultNumbers = document.getElementById("result-numbers")
// const resultOrder = document.getElementById("result-order")

// Variável para controlar qual rodada está sendo exibida (1°, 2°, 3°...)
// let round = 1

// ============================================================
// EVENTOS DE INPUT: SANITIZAÇÃO DOS CAMPOS NUMÉRICOS
// ============================================================

// Garante que o campo "quantidade" aceite apenas inteiros positivos (mínimo 1)
// quantity.oninput = () => {
//   let value = parseInt(quantity.value)
//   if (isNaN(value) || value < 1) {
//     quantity.value = 1
//   }
// }

// Garante que o campo "de" aceite apenas inteiros não negativos
// from.oninput = () => {
//   let value = parseInt(from.value)
//   if (isNaN(value) || value < 0) {
//     from.value = 0
//   }
// }

// Garante que o campo "até" aceite apenas inteiros positivos (mínimo 1)
// to.oninput = () => {
//   let value = parseInt(to.value)
//   if (isNaN(value) || value < 1) {
//     to.value = 1
//   }
// }

// ============================================================
// FUNÇÃO: VALIDAÇÃO DOS INPUTS
// ============================================================

// Valida se os valores do formulário são coerentes antes de sortear.
// Retorna true se válido, false se houver erro.
// function validateInputs() {
//   const qty = parseInt(quantity.value)
//   const min = parseInt(from.value)
//   const max = parseInt(to.value)

//   // Verifica se o valor mínimo é menor que o máximo
//   if (min >= max) {
//     alert("O valor 'De' deve ser menor que o valor 'Até'.")
//     return false
//   }

//   // Verifica se a quantidade pedida é possível sem repetição
//   if (noRepeat.checked && qty > (max - min + 1)) {
//     alert("Não é possível sortear essa quantidade de números sem repetição nesse intervalo.")
//     return false
//   }

//   return true
// }

// ============================================================
// FUNÇÃO: GERAÇÃO DE NÚMERO ALEATÓRIO
// ============================================================

// Gera e retorna um número inteiro aleatório entre min e max (ambos inclusivos).
// function randomNumber(min, max) {
//   return Math.floor(Math.random() * (max - min + 1)) + min
// }

// ============================================================
// FUNÇÃO: SORTEIO DOS NÚMEROS
// ============================================================

// Sorteia a quantidade de números solicitada dentro do intervalo informado.
// Respeita a opção de não repetição se o toggle estiver ativo.
// Retorna um array com os números sorteados.
// function sortNumbers(qty, min, max, allowRepeat) {
//   const numbers = []

//   // Continua sorteando até atingir a quantidade desejada
//   while (numbers.length < qty) {
//     const number = randomNumber(min, max)

//     // Se a opção "não repetir" estiver ativa, verifica se o número já foi sorteado
//     if (!allowRepeat && numbers.includes(number)) {
//       continue
//     }

//     numbers.push(number)
//   }

//   return numbers
// }

// ============================================================
// FUNÇÃO: EXIBIÇÃO DOS RESULTADOS
// ============================================================

// Recebe o array de números sorteados e os exibe na seção de resultado.
// Cada número é criado como um elemento span com animação de entrada.
// function displayResults(numbers) {
//   // Limpa os números anteriores antes de exibir os novos
//   resultNumbers.innerHTML = ""

//   // Cria e adiciona um elemento para cada número sorteado
//   numbers.forEach((number, index) => {
//     const span = document.createElement("span")
//     span.classList.add("result-number")

//     // Define o índice como variável CSS para controlar o delay da animação em sequência
//     span.style.setProperty("--index", index)

//     span.textContent = number

//     resultNumbers.append(span)
//   })

//   // Atualiza o texto da rodada: 1° RESULTADO, 2° RESULTADO, etc.
//   resultOrder.textContent = `${round}° RESULTADO`
// }

// ============================================================
// FUNÇÃO: RESETAR PARA O FORMULÁRIO
// ============================================================

// Oculta a seção de resultado e exibe novamente o formulário.
// Reinicia o contador de rodadas para a próxima sessão de sorteio.
// function resetToForm() {
//   resultNumbers.innerHTML = ""
//   round = 1
//   resultOrder.textContent = `${round}° RESULTADO`

//   // Oculta o resultado e exibe o formulário
//   resultSection.classList.add("hidden")
//   formSection.classList.remove("hidden")
// }

// ============================================================
// EVENTO: CLIQUE NO BOTÃO "SORTEAR"
// ============================================================

// Captura o clique no botão de sortear, valida os inputs, realiza o sorteio
// e exibe os resultados ocultando o formulário.
// btnSort.addEventListener("click", () => {
//   // Valida os inputs antes de prosseguir
//   if (!validateInputs()) return

//   // Captura os valores dos campos
//   const qty = parseInt(quantity.value)
//   const min = parseInt(from.value)
//   const max = parseInt(to.value)
//   const allowRepeat = !noRepeat.checked

//   // Realiza o sorteio e obtém o array de números
//   const numbers = sortNumbers(qty, min, max, allowRepeat)

//   // Exibe os resultados na tela
//   displayResults(numbers)

//   // Oculta o formulário e exibe a seção de resultado
//   formSection.classList.add("hidden")
//   resultSection.classList.remove("hidden")
// })

// ============================================================
// EVENTO: CLIQUE NO BOTÃO "SORTEAR NOVAMENTE"
// ============================================================

// Incrementa o contador de rodadas e realiza um novo sorteio
// sem voltar para a tela do formulário, mantendo os mesmos parâmetros.
// btnAgain.addEventListener("click", () => {
//   // Incrementa a rodada
//   round++

//   // Captura os mesmos valores do formulário (mantidos em memória)
//   const qty = parseInt(quantity.value)
//   const min = parseInt(from.value)
//   const max = parseInt(to.value)
//   const allowRepeat = !noRepeat.checked

//   // Valida antes de sortear novamente
//   if (!validateInputs()) {
//     resetToForm()
//     return
//   }

//   // Sorteia e exibe os novos resultados
//   const numbers = sortNumbers(qty, min, max, allowRepeat)
//   displayResults(numbers)
// })
