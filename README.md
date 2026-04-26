# Numbers — Sorteador de Números

Aplicação web para sortear números aleatórios dentro de um intervalo definido pelo usuário.

---

## Requisitos atendidos

### Estrutura da página
- [x] Título principal ("SORTEADOR DE NÚMEROS")
- [x] Seção explicando como o sorteador funciona (FAQ com duas perguntas frequentes)
- [x] Campo para quantidade de números a sortear
- [x] Campo para valor mínimo do intervalo
- [x] Campo para valor máximo do intervalo
- [x] Opção de não repetir números (toggle)

### Funcionalidades principais
- [x] Usuário insere a quantidade de números desejada
- [x] Usuário insere o valor mínimo e máximo
- [x] Botão "Sortear" exibe os números sorteados na tela
- [x] Quando "Não repetir número" está ativo, nenhum número se repete

### Validações
- [x] Campos vazios bloqueiam o sorteio
- [x] O valor máximo deve ser maior que o mínimo
- [x] Quantidade não pode exceder o intervalo disponível com não-repetição ativa
- [x] Mensagens de erro amigáveis exibidas em tempo real abaixo do formulário

### Exibição dos resultados
- [x] Números exibidos de forma clara e organizada
- [x] Animação de sorteio: cada número aparece dentro de um blob roxo que rotaciona e some
- [x] Resultado atualizado a cada novo sorteio

---

## Além dos requisitos

Estes itens não faziam parte dos requisitos originais e foram adicionados para melhorar a experiência:

- **Botão "Sortear Novamente"** — permite fazer um novo sorteio com os mesmos parâmetros sem voltar ao formulário
- **Botão "Voltar"** — retorna ao formulário a partir da tela de resultado, resetando o estado
- **Contador de rodadas** — exibe "1° RESULTADO", "2° RESULTADO"... a cada sorteio consecutivo
- **Layout responsivo** — design adaptado para desktop (duas colunas) e mobile (coluna única centralizada)
- **Validação em tempo real** — erros aparecem conforme o usuário digita, sem precisar clicar em "Sortear"
- **Botão desabilitado visualmente** — o botão "Sortear" fica com opacidade reduzida e cursor bloqueado enquanto há erros
- **Labels interativas** — as labels NÚMEROS, DE e ATÉ ficam brancas por padrão e mudam para roxo apenas quando o input correspondente está em hover ou foco
- **Borda gradiente animada** — inputs e botões exibem uma borda com gradiente colorido em rotação contínua no hover/foco
- **Campo NÚMEROS protegido contra zero** — impede que o usuário confirme o valor 0, mas permite apagar livremente para redigitar
- **Logo centralizado no mobile** — cabeçalho alinhado com o restante do layout em telas pequenas

---

## Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, animações com `@keyframes` e `@property`)
- JavaScript (ES6+, DOM, validação ao vivo)
- Google Fonts: Sora, Roboto Mono, Roboto Flex
