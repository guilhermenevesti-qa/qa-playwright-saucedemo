import { test, expect, Page } from '@playwright/test';

const URL = 'https://www.saucedemo.com/';

async function fazerLogin(page: Page, usuario: string, senha: string) {
  await page.goto(URL);
  await page.locator('#user-name').fill(usuario);
  await page.locator('#password').fill(senha);
  await page.locator('#login-button').click();
}

test.describe('Login', () => {
  test('CT-01: login com usuário válido abre a lista de produtos', async ({ page }) => {
    await fazerLogin(page, 'standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('CT-02: login com senha errada mostra mensagem de erro', async ({ page }) => {
    await fazerLogin(page, 'standard_user', 'senha_errada');

    await expect(page.locator('[data-test="error"]')).toContainText(
      'Username and password do not match'
    );
  });

  test('CT-03: usuário bloqueado não consegue entrar', async ({ page }) => {
    await fazerLogin(page, 'locked_out_user', 'secret_sauce');

    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
  });
});

test.describe('Carrinho e compra', () => {
  test('CT-04: adicionar um produto atualiza o contador do carrinho', async ({ page }) => {
    await fazerLogin(page, 'standard_user', 'secret_sauce');

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('CT-05: compra completa mostra a mensagem de sucesso', async ({ page }) => {
    await fazerLogin(page, 'standard_user', 'secret_sauce');

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();

    await page.locator('#first-name').fill('Maria');
    await page.locator('#last-name').fill('Silva');
    await page.locator('#postal-code').fill('29100000');
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });
});

test.describe('Produtos', () => {
  test('CT-06: ordenar por preço do menor para o maior', async ({ page }) => {
    await fazerLogin(page, 'standard_user', 'secret_sauce');

    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const precos = page.locator('.inventory_item_price');
    await expect(precos.first()).toHaveText('$7.99');
    await expect(precos.last()).toHaveText('$49.99');
  });
});
