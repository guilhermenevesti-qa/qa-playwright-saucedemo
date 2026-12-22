# QA Playwright: Sauce Demo

Projeto de estudo de automação de testes E2E com **Playwright** e **TypeScript**, aplicado ao [Sauce Demo](https://www.saucedemo.com/), uma loja fictícia criada para praticar testes.

## Cenários automatizados

| ID | Cenário | Resultado esperado |
|----|---------|--------------------|
| CT-01 | Login com usuário válido | Abre a lista de produtos |
| CT-02 | Login com senha errada | Mostra mensagem de erro |
| CT-03 | Login com usuário bloqueado | Usuário não consegue entrar |
| CT-04 | Adicionar produto ao carrinho | Contador do carrinho mostra 1 |
| CT-05 | Compra completa (checkout) | Mensagem de sucesso do pedido |
| CT-06 | Ordenar produtos por preço (menor para maior) | Primeiro item é o mais barato e o último é o mais caro |

## Tecnologias

- Playwright
- TypeScript
- Node.js

## Como rodar

1. Instale o [Node.js](https://nodejs.org/) (versão LTS).
2. Baixe este projeto e, dentro da pasta, execute:

```
npm install
npx playwright install chromium
npx playwright test --project=chromium
```

3. Para abrir o relatório dos testes:

```
npx playwright show-report
```

## Resultado

6 testes executados no Chromium, 6 aprovados.

## Observações

- Os usuários e senhas usados são públicos, fornecidos pelo próprio site de treino. Nenhum dado real é utilizado.
- Projeto de estudo, em evolução.

## Autor

Guilherme Baêta Neves de Souza, Analista de Testes (QA)
