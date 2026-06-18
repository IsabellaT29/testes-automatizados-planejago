import { test, expect } from '@playwright/test';

test('CT10 Validação de Estado Vazio: Deve exibir feedback adequado quando a geração do relatório não retornar dados', async ({ page }) => {

  // 1. Força a rota de login
  await page.goto('http://127.0.0.1:8000/auth/login');
  await page.waitForLoadState('networkidle');

  // Fazemos login com as credenciais padrão do seeder
  await page.fill('input[name="email"]', 'user@mail.com');
  await page.fill('input[name="password"]', '12345678');
  await page.click('button[type="submit"]');
  await page.waitForLoadState('networkidle');

  // 2. Navega direto para a tela de Relatórios
  await page.goto('http://127.0.0.1:8000/relatorio');
  await page.waitForLoadState('networkidle');

  // 3. Clica direto em Gerar com o que estiver na tela
  // Como o sistema não está tratando o estado vazio, ele vai cair no catch
  await page.click('button:has-text("Gerar")');
  await page.waitForLoadState('networkidle');

  // 4. Validação com o Tratamento de Erro personalizado 
  try {
    const mensagemVazia = page.locator('text="Nenhum lançamento encontrado para o período selecionado."');
    // Espera até 3 segundos para ver se a mensagem de aviso aparece
    await expect(mensagemVazia).toBeVisible({ timeout: 3000 });
  } catch (error) {
    // Como a mensagem NÃO vai aparecer, o teste vai parar aqui e printar a mensagem no terminal!
    console.error('\n❌ [ERRO DE USABILIDADE]: O teste falhou. Não há dados, mas o usuário não foi notificado!');
    throw new Error('O sistema não exibiu a mensagem de feedback de estado vazio para o usuário.');
  }


  // 5. Validação complementar dos contadores (Só rodaria se o try passasse)
  await expect(page.locator('text="Total de Lançamentos"').locator('..').locator('span').nth(1)).hasText('0');
  await expect(page.locator('text="Pagas"').locator('..').locator('span').nth(1)).hasText('0');
  await expect(page.locator('text="Não Pagas"').locator('..').locator('span').nth(1)).hasText('0');
});