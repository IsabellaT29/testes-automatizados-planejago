# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\fluxo-completo.spec.js >> CT10: Fluxo-Completo Login > Criar receita > Criar Despesa > Ver Gráfico
- Location: test\fluxo-completo.spec.js:3:5

# Error details

```
Error: locator.press: Unknown key: "Dead"
Call log:
  - waiting for getByRole('textbox', { name: 'Descrição' })
    - locator resolved to <input type="text" required="" name="descricao" id="descricao_receita" placeholder="Ex: Vale Alimentício" class="block w-full px-3 py-2.5 text-sm text-gray-900 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-[#615ACD] focus:border-[#615ACD] placeholder-gray-400"/>
  - elementHandle.press("Dead")

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - link "PlanejaGo" [ref=e7] [cursor=pointer]:
          - /url: http://localhost:8000/dashboard
        - generic [ref=e9]:
          - link "Lançamentos" [ref=e10] [cursor=pointer]:
            - /url: http://localhost:8000/lancamentos
          - link "Relatórios" [ref=e11] [cursor=pointer]:
            - /url: http://localhost:8000/relatorio
          - link "Calculadora" [ref=e12] [cursor=pointer]:
            - /url: http://localhost:8000/calculadora
      - button "Abrir menu de usuário" [ref=e15]:
        - generic [ref=e17]: Abrir menu de usuário
        - img [ref=e18]
  - main [ref=e20]:
    - generic [ref=e21]:
      - list [ref=e22]:
        - listitem [ref=e23]:
          - link "Home" [ref=e24] [cursor=pointer]:
            - /url: /dashboard
          - img [ref=e25]
        - listitem [ref=e27]: Lançamentos
      - generic [ref=e28]:
        - heading "Lançamentos" [level=2] [ref=e29]
        - button [ref=e31]:
          - img [ref=e32] [cursor=pointer]
    - generic [ref=e35]:
      - generic [ref=e36]:
        - heading "Saldo Total" [level=3] [ref=e37]
        - paragraph [ref=e38]: R$ 0,00
      - generic [ref=e39]:
        - heading "Receitas" [level=3] [ref=e40]
        - paragraph [ref=e41]: + R$ 0,00
      - generic [ref=e42]:
        - heading "Despesas" [level=3] [ref=e43]
        - paragraph [ref=e44]: "- R$ 0,00"
    - generic [ref=e47]:
      - generic [ref=e48]: Search
      - generic [ref=e49]:
        - generic:
          - img
        - searchbox "Search" [ref=e50]
    - generic [ref=e52]:
      - generic [ref=e54]:
        - generic [ref=e55]:
          - heading "Nova Receita" [level=2] [ref=e56]
          - paragraph [ref=e57]: Preencha os dados abaixo para registrar a receita.
        - generic [ref=e58]:
          - generic [ref=e59]: Descrição
          - textbox "Descrição" [active] [ref=e60]:
            - /placeholder: "Ex: Vale Alimentício"
            - text: Sal
        - generic [ref=e61]:
          - generic [ref=e62]:
            - generic [ref=e63]: Valor
            - generic [ref=e64]:
              - generic:
                - generic: R$
              - spinbutton "Valor" [ref=e65]
          - generic [ref=e66]:
            - generic [ref=e67]: Data da Criação
            - textbox "Data da Criação" [ref=e68]
        - generic [ref=e69]:
          - generic [ref=e70]:
            - generic [ref=e71]: Categoria
            - combobox "Categoria" [ref=e72]:
              - option "Selecione" [disabled]
              - option "Salário" [selected]
              - option "Investimentos"
              - option "Empréstimos"
          - generic [ref=e73]:
            - generic [ref=e74]: Frequência
            - combobox "Frequência" [ref=e75]:
              - option "Selecione" [disabled]
              - option "Não se repete" [selected]
              - option "Diariamente"
              - option "Semanalmente"
              - option "Mensalmente"
        - generic [ref=e76]:
          - button "Cancelar" [ref=e77]
          - button "Salvar Receita" [ref=e78]
      - table [ref=e79]:
        - rowgroup [ref=e80]:
          - row "Junho de 2026" [ref=e81]:
            - columnheader "Junho de 2026" [ref=e82]:
              - generic [ref=e83]:
                - button [ref=e84]:
                  - img [ref=e85]
                - button "Junho de 2026" [ref=e88] [cursor=pointer]:
                  - generic [ref=e89]: Junho de 2026
                  - img [ref=e90]
                - button [ref=e92]:
                  - img [ref=e93]
        - rowgroup [ref=e95]:
          - row "Tipo Descrição Categoria Valor Ações" [ref=e96]:
            - columnheader [ref=e97]
            - columnheader "Tipo" [ref=e98]
            - columnheader "Descrição" [ref=e99]
            - columnheader "Categoria" [ref=e100]
            - columnheader "Valor" [ref=e101]
            - columnheader "Ações" [ref=e102]
        - rowgroup [ref=e103]:
          - row "Nenhuma movimentação registrada. Comece adicionando uma receita ou despesa no botão acima!" [ref=e104]:
            - cell "Nenhuma movimentação registrada. Comece adicionando uma receita ou despesa no botão acima!" [ref=e105]:
              - generic [ref=e106]:
                - img [ref=e107]
                - paragraph [ref=e109]: Nenhuma movimentação registrada.
                - paragraph [ref=e110]: Comece adicionando uma receita ou despesa no botão acima!
          - row "Nenhum lançamento encontrado para este mês." [ref=e111]:
            - cell "Nenhum lançamento encontrado para este mês." [ref=e112]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('CT10: Fluxo-Completo Login > Criar receita > Criar Despesa > Ver Gráfico', async ({ page }) => {
  4  |   await page.goto('http://localhost:8000/');
  5  |   await page.getByRole('link', { name: 'Começar' }).click();
  6  |   await page.getByRole('textbox', { name: 'Ex: João Silva' }).click();
  7  |   await page.getByRole('textbox', { name: 'Ex: João Silva' }).fill('Maria');
  8  |   await page.locator('input[name="data_nascimento"]').fill('2004-03-12');
  9  |   await page.getByRole('textbox', { name: 'Ex: usuario@gmail.com' }).click();
  10 |   await page.getByRole('textbox', { name: 'Ex: usuario@gmail.com' }).fill('maria@gmail.com');
  11 |   await page.locator('input[name="password"]').click();
  12 |   await page.locator('input[name="password"]').fill('senha12345678');
  13 |   await page.locator('input[name="password_confirmation"]').click();
  14 |   await page.locator('input[name="password_confirmation"]').fill('senha12345678');
  15 |   await page.getByRole('button', { name: 'Cadastrar-se' }).click();
  16 | 
  17 |   // Validação 1: Espera-se que, após o cadastro/login, o sistema redirecione com sucesso para o Dashboard e exiba a mensagem de boas-vindas ao usuário.
  18 |   await expect(page.getByText('Olá, Maria! Poupar hoje é')).toBeVisible();
  19 | 
  20 |   await page.getByRole('link', { name: 'Lançamentos' }).click();
  21 |   await page.locator('#btn-dropdown-lancamento').click();
  22 |   await page.getByRole('button', { name: 'Nova Receita' }).click();
  23 |   await page.getByRole('textbox', { name: 'Descrição' }).click();
  24 |   await page.getByRole('textbox', { name: 'Descrição' }).fill('Sal');
> 25 |   await page.getByRole('textbox', { name: 'Descrição' }).press('Dead');
     |                                                          ^ Error: locator.press: Unknown key: "Dead"
  26 |   await page.getByRole('textbox', { name: 'Descrição' }).fill('Salário');
  27 |   await page.getByRole('spinbutton', { name: 'Valor' }).click();
  28 |   await page.getByRole('spinbutton', { name: 'Valor' }).fill('1500');
  29 |   await page.getByRole('textbox', { name: 'Data da Criação' }).fill('2026-06-17');
  30 |   await page.locator('#frequencia_receita').selectOption('4');
  31 |   await page.getByRole('button', { name: 'Salvar Receita' }).click();
  32 | 
  33 |   // Validação 2: Espera-se que, após salvar a transação, a nova receita (Salário) apareça visível como um item na tabela de lançamentos.
  34 |   await expect(page.getByRole('cell', { name: 'Salário' }).first()).toBeVisible();
  35 | 
  36 |   await page.locator('#btn-dropdown-lancamento').click();
  37 |   await page.getByRole('button', { name: 'Nova Despesa' }).click();
  38 |   await page.getByRole('textbox', { name: 'Descrição Descrição' }).click();
  39 |   await page.getByRole('textbox', { name: 'Descrição Descrição' }).fill('Conta energia');
  40 |   await page.getByRole('spinbutton', { name: 'Valor Valor' }).click();
  41 |   await page.getByRole('spinbutton', { name: 'Valor Valor' }).fill('350');
  42 |   await page.locator('#status').selectOption('false');
  43 |   await page.getByRole('textbox', { name: 'Data da Criação Data da Cria' }).fill('2026-06-17');
  44 |   await page.getByRole('button', { name: 'Salvar Despesa' }).click();
  45 |   await page.getByRole('textbox', { name: 'Data de Vencimento Data de' }).fill('2026-06-17');
  46 |   await page.getByRole('button', { name: 'Salvar Despesa' }).click();
  47 | 
  48 |   // Validação 3: Espera-se que, após salvar a transação, a nova despesa (Conta energia) também conste visível na tabela de lançamentos.
  49 |   await expect(page.getByRole('cell', { name: 'Conta energia' })).toBeVisible();
  50 | 
  51 |   await page.locator('div').nth(4).click();
  52 |   
  53 |   // Validação 4: Espera-se que, ao retornar/acessar a área do painel, o container do gráfico ("Semestre Atual") seja renderizado e esteja visível na tela.
  54 |   await expect(page.locator('div').filter({ hasText: 'Semestre Atual' }).nth(2)).toBeVisible();
  55 | });
```