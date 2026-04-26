// ============================================================
// SELEÇÃO DE ELEMENTOS
// ============================================================

// Seleciona os campos numéricos do formulário
const quantity = document.getElementById("quantity")
const from = document.getElementById("from")
const to = document.getElementById("to")

// Seleciona o toggle de "não repetir número"
const noRepeat = document.getElementById("no-repeat")

// Seleciona os botões de ação
const btnSort = document.getElementById("btn-sort")
const btnAgain = document.getElementById("btn-again")
const btnBack = document.getElementById("btn-back")

// Seleciona o elemento de mensagem de erro
const fieldError = document.getElementById("field-error")

// Seleciona as seções de formulário e resultado
const formSection = document.getElementById("form-section")
const resultSection = document.getElementById("result-section")

// Seleciona o container dos números sorteados e o texto da rodada
const resultNumbers = document.getElementById("result-numbers")
const resultOrder = document.getElementById("result-order")

// Variável para controlar qual rodada está sendo exibida (1°, 2°, 3°...)
let round = 1

// ============================================================
// FUNÇÃO: EXIBIR / LIMPAR ERRO
// ============================================================

function showError(msg) {
  fieldError.textContent = msg
  fieldError.classList.remove("hidden")
  btnSort.disabled = true
  btnSort.classList.add("btn-sort--disabled")
}

function clearError() {
  fieldError.textContent = ""
  fieldError.classList.add("hidden")
  btnSort.disabled = false
  btnSort.classList.remove("btn-sort--disabled")
}

// ============================================================
// FUNÇÃO: VALIDAÇÃO AO VIVO (chamada a cada input)
// ============================================================

function liveValidate() {
  const qtyRaw = quantity.value.trim()
  const fromRaw = from.value.trim()
  const toRaw   = to.value.trim()

  if (qtyRaw === "" || fromRaw === "" || toRaw === "") {
    showError("Preencha todos os campos antes de sortear.")
    return
  }

  const qty = parseInt(qtyRaw)
  const min = parseInt(fromRaw)
  const max = parseInt(toRaw)

  if (qty < 1) {
    showError("A quantidade de números deve ser no mínimo 1.")
    return
  }

  if (min >= max) {
    showError("O valor \"De\" deve ser menor que o valor \"Até\".")
    return
  }

  if (noRepeat.checked && qty > (max - min + 1)) {
    showError("Não é possível sortear essa quantidade sem repetição nesse intervalo.")
    return
  }

  clearError()
}

// ============================================================
// EVENTOS DE INPUT: SANITIZAÇÃO + VALIDAÇÃO AO VIVO
// ============================================================

// Impede 0 no campo NÚMEROS, mas permite apagar o campo
quantity.oninput = () => {
  const value = parseInt(quantity.value)
  if (!isNaN(value) && value < 1) {
    quantity.value = 1
  }
  liveValidate()
}

// Permite apagar, mas impede negativos
from.oninput = () => {
  const value = parseInt(from.value)
  if (!isNaN(value) && value < 0) {
    from.value = 0
  }
  liveValidate()
}

to.oninput = () => {
  liveValidate()
}

noRepeat.onchange = () => {
  liveValidate()
}

// ============================================================
// FUNÇÃO: VALIDAÇÃO DOS INPUTS
// ============================================================

// Valida se os valores do formulário são coerentes antes de sortear.
// Retorna true se válido, false se houver erro.
function validateInputs() {
  const qty = parseInt(quantity.value)
  const min = parseInt(from.value)
  const max = parseInt(to.value)

  if (isNaN(qty) || isNaN(min) || isNaN(max)) return false
  if (min >= max) return false
  if (noRepeat.checked && qty > (max - min + 1)) return false

  return true
}

// ============================================================
// FUNÇÃO: GERAÇÃO DE NÚMERO ALEATÓRIO
// ============================================================

// Gera e retorna um número inteiro aleatório entre min e max (ambos inclusivos).
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// ============================================================
// FUNÇÃO: SORTEIO DOS NÚMEROS
// ============================================================

// Sorteia a quantidade de números solicitada dentro do intervalo informado.
// Respeita a opção de não repetição se o toggle estiver ativo.
// Retorna um array com os números sorteados.
function sortNumbers(qty, min, max, allowRepeat) {
  const numbers = []

  // Continua sorteando até atingir a quantidade desejada
  while (numbers.length < qty) {
    const number = randomNumber(min, max)

    // Se a opção "não repetir" estiver ativa, verifica se o número já foi sorteado
    if (!allowRepeat && numbers.includes(number)) {
      continue
    }

    numbers.push(number)
  }

  return numbers
}

// ============================================================
// FUNÇÃO: EXIBIÇÃO DOS RESULTADOS
// ============================================================

// Recebe o array de números sorteados e os exibe na seção de resultado.
// Cada número é exibido sequencialmente com um setTimeout, igual ao projeto modelo.
function displayResults(numbers) {
  // Limpa os números anteriores antes de exibir os novos
  resultNumbers.innerHTML = ""

  // Atualiza o texto da rodada: 1° RESULTADO, 2° RESULTADO, etc.
  resultOrder.textContent = `${round}° RESULTADO`

  // Índice do número atual a ser exibido
  let i = 0

  // Função recursiva que exibe um número por vez com intervalo entre eles
  function showNext() {
    if (i < numbers.length) {
      // Cria a div do blob roxo que fará a animação de rotação
      const animDiv = document.createElement("div")
      animDiv.classList.add("animation-number")

      // Cria a span do número dentro do blob
      const span = document.createElement("span")
      span.classList.add("number-sorted")
      span.textContent = numbers[i]

      // Adiciona o número dentro do blob e o blob no container
      animDiv.append(span)
      resultNumbers.append(animDiv)

      i++
      // Aguarda o tempo da animação antes de exibir o próximo número
      setTimeout(showNext, 2400)
    }
  }

  // Pequeno atraso inicial antes de começar a exibir os números
  setTimeout(showNext, 300)
}

// ============================================================
// FUNÇÃO: RESETAR PARA O FORMULÁRIO
// ============================================================

// Oculta a seção de resultado e exibe novamente o formulário.
// Reinicia o contador de rodadas para a próxima sessão de sorteio.
function resetToForm() {
  resultNumbers.innerHTML = ""
  round = 1
  resultOrder.textContent = `${round}° RESULTADO`

  // Oculta o resultado e exibe o formulário
  resultSection.classList.add("hidden")
  formSection.classList.remove("hidden")
}

// ============================================================
// EVENTO: CLIQUE NO BOTÃO "SORTEAR"
// ============================================================

// Captura o clique no botão de sortear, valida os inputs, realiza o sorteio
// e exibe os resultados ocultando o formulário.
btnSort.addEventListener("click", () => {
  // Valida os inputs antes de prosseguir
  if (!validateInputs()) return

  // Captura os valores dos campos
  const qty = parseInt(quantity.value)
  const min = parseInt(from.value)
  const max = parseInt(to.value)
  const allowRepeat = !noRepeat.checked

  // Realiza o sorteio e obtém o array de números
  const numbers = sortNumbers(qty, min, max, allowRepeat)

  // Exibe os resultados na tela
  displayResults(numbers)

  // Oculta o formulário e exibe a seção de resultado
  formSection.classList.add("hidden")
  resultSection.classList.remove("hidden")
})

// ============================================================
// EVENTO: CLIQUE NO BOTÃO "SORTEAR NOVAMENTE"
// ============================================================

// Incrementa o contador de rodadas e realiza um novo sorteio
// sem voltar para a tela do formulário, mantendo os mesmos parâmetros.
btnAgain.addEventListener("click", () => {
  // Incrementa a rodada
  round++

  // Captura os mesmos valores do formulário (mantidos em memória)
  const qty = parseInt(quantity.value)
  const min = parseInt(from.value)
  const max = parseInt(to.value)
  const allowRepeat = !noRepeat.checked

  // Valida antes de sortear novamente
  if (!validateInputs()) {
    resetToForm()
    return
  }

  // Sorteia e exibe os novos resultados
  const numbers = sortNumbers(qty, min, max, allowRepeat)
  displayResults(numbers)
})

// ============================================================
// EVENTO: CLIQUE NO BOTÃO "VOLTAR"
// ============================================================

// Volta para a tela inicial do formulário, resetando o estado do sorteio.
btnBack.addEventListener("click", () => {
  resetToForm()
})
