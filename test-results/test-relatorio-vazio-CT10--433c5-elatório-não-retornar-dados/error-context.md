# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\relatorio-vazio.spec.js >> CT10 Validação de Estado Vazio: Deve exibir feedback adequado quando a geração do relatório não retornar dados
- Location: test\relatorio-vazio.spec.js:3:5

# Error details

```
Error: O sistema não exibiu a mensagem de feedback de estado vazio para o usuário.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - link "PlanejaGo" [ref=e7] [cursor=pointer]:
          - /url: http://127.0.0.1:8000/dashboard
        - generic [ref=e9]:
          - link "Lançamentos" [ref=e10] [cursor=pointer]:
            - /url: http://127.0.0.1:8000/lancamentos
          - link "Relatórios" [ref=e11] [cursor=pointer]:
            - /url: http://127.0.0.1:8000/relatorio
          - link "Calculadora" [ref=e12] [cursor=pointer]:
            - /url: http://127.0.0.1:8000/calculadora
      - button "Abrir menu de usuário" [ref=e15]:
        - generic [ref=e17]: Abrir menu de usuário
        - img [ref=e18]
  - main [ref=e20]:
    - generic [ref=e22]:
      - list [ref=e23]:
        - listitem [ref=e24]:
          - link "Home" [ref=e25] [cursor=pointer]:
            - /url: /dashboard
          - img [ref=e26]
        - listitem [ref=e28]: Relatórios
      - heading "Relatórios" [level=2] [ref=e29]
      - generic [ref=e30]:
        - generic [ref=e31]:
          - generic [ref=e32]: Período
          - combobox "Período" [ref=e33]:
            - option "Selecione" [disabled] [selected]
            - option "Hoje"
            - option "Esta semana"
            - option "Este mês"
        - generic [ref=e34]:
          - generic [ref=e35]: Tipo de Lançamento
          - combobox "Tipo de Lançamento" [ref=e36]:
            - option "Selecione" [disabled] [selected]
            - option "Despesa"
            - option "Receita"
        - generic [ref=e37]:
          - generic [ref=e38]: Categoria
          - combobox "Categoria" [ref=e39]:
            - option "Todas" [selected]
            - option "Casa"
            - option "Educação"
            - option "Saúde"
            - option "Salário"
            - option "Investimentos"
            - option "Empréstimos"
        - generic [ref=e40]:
          - generic [ref=e41]: Status
          - combobox "Status" [ref=e42]:
            - option "Todos" [selected]
            - option "Paga"
            - option "Não Paga"
        - button "Gerar" [ref=e44]:
          - img [ref=e45]
          - text: Gerar
      - generic [ref=e47]:
        - generic [ref=e48]:
          - generic [ref=e49]: Total de Lançamentos
          - generic [ref=e50]: "6"
        - generic [ref=e51]:
          - generic [ref=e52]: Valor Total
          - generic [ref=e53]: R$ 856,40
        - generic [ref=e54]:
          - generic [ref=e55]: Pagas
          - generic [ref=e56]: "3"
        - generic [ref=e57]:
          - generic [ref=e58]: Não Pagas
          - generic [ref=e59]: "3"
      - generic [ref=e60]:
        - generic [ref=e61]:
          - heading "Despesas ao Longo da Semana" [level=3] [ref=e62]
          - generic [ref=e64]:
            - 'application "line chart with 1 data series: Despesas (R$)" [ref=e65]':
              - generic [ref=e68]:
                - generic "R$ 500" [ref=e69]
                - generic "R$ 400" [ref=e70]
                - generic "R$ 300" [ref=e71]
                - generic "R$ 200" [ref=e72]
                - generic "R$ 100" [ref=e73]
                - generic "R$ 0" [ref=e74]
              - generic [ref=e88]:
                - generic "Segunda" [ref=e89]
                - generic "Terça" [ref=e90]
                - generic "Quarta" [ref=e91]
                - generic "Quinta" [ref=e92]
                - generic "Sexta" [ref=e93]
                - generic "Sábado" [ref=e94]
                - generic "Domingo" [ref=e95]
            - status [ref=e96]
            - tooltip
        - generic [ref=e97]:
          - heading "Despesas por Categoria" [level=3] [ref=e98]
          - generic [ref=e100]:
            - application "donut chart with 3 data series" [ref=e101]:
              - generic [ref=e104]:
                - generic [ref=e107]:
                  - generic:
                    - generic: 29.2%
                  - generic:
                    - generic: 60.9%
                  - generic:
                    - generic: 9.9%
                - generic [ref=e114]:
                  - generic: Total
                  - generic: R$ 856,40
            - generic [ref=e115]:
              - button "Educação, visible. Press Enter or Space to toggle." [ref=e116] [cursor=pointer]:
                - generic [ref=e117]:
                  - img
                - generic [ref=e118]: Educação
              - button "Casa, visible. Press Enter or Space to toggle." [ref=e119] [cursor=pointer]:
                - generic [ref=e120]:
                  - img
                - generic [ref=e121]: Casa
              - button "Saúde, visible. Press Enter or Space to toggle." [ref=e122] [cursor=pointer]:
                - generic [ref=e123]:
                  - img
                - generic [ref=e124]: Saúde
            - status [ref=e125]
      - generic [ref=e126]:
        - 'heading "Comparativo: Pagas vs Não Pagas" [level=3] [ref=e127]'
        - generic [ref=e129]:
          - 'application "bar chart with 2 data series: Paga, Não Paga" [ref=e130]':
            - generic [ref=e133]:
              - generic "R$ 500" [ref=e134]
              - generic "R$ 400" [ref=e135]
              - generic "R$ 300" [ref=e136]
              - generic "R$ 200" [ref=e137]
              - generic "R$ 100" [ref=e138]
              - generic "R$ 0" [ref=e139]
            - generic [ref=e140]:
              - generic [ref=e144]:
                - generic:
                  - generic:
                    - generic: R$ 360,50
                - generic:
                  - generic:
                    - generic: R$ 495,90
              - generic "Lançamentos" [ref=e151]
          - generic [ref=e152]:
            - button "Paga, visible. Press Enter or Space to toggle." [ref=e153] [cursor=pointer]:
              - generic [ref=e154]:
                - img
              - generic [ref=e155]: Paga
            - button "Não Paga, visible. Press Enter or Space to toggle." [ref=e156] [cursor=pointer]:
              - generic [ref=e157]:
                - img
              - generic [ref=e158]: Não Paga
          - status [ref=e159]
          - tooltip
      - generic [ref=e160]:
        - generic [ref=e161]:
          - heading "Despesas desse Período" [level=3] [ref=e162]
          - generic [ref=e163]: 6 registro(s)
        - table [ref=e165]:
          - rowgroup [ref=e166]:
            - row "Descrição Categoria Valor Data Status" [ref=e167]:
              - columnheader "Descrição" [ref=e168]
              - columnheader "Categoria" [ref=e169]
              - columnheader "Valor" [ref=e170]
              - columnheader "Data" [ref=e171]
              - columnheader "Status" [ref=e172]
          - rowgroup [ref=e173]:
            - row "Despesa Editada pelo Playwright Educação R$ 250,00 01/06/2026 Não Paga" [ref=e174]:
              - cell "Despesa Editada pelo Playwright" [ref=e175]
              - cell "Educação" [ref=e176]
              - cell "R$ 250,00" [ref=e177]
              - cell "01/06/2026" [ref=e178]
              - cell "Não Paga" [ref=e179]:
                - generic [ref=e180]: Não Paga
            - row "Verificacao Playwright CT07 Casa R$ 175,50 01/06/2026 Paga" [ref=e181]:
              - cell "Verificacao Playwright CT07" [ref=e182]
              - cell "Casa" [ref=e183]
              - cell "R$ 175,50" [ref=e184]
              - cell "01/06/2026" [ref=e185]
              - cell "Paga" [ref=e186]:
                - generic [ref=e187]: Paga
            - row "Conta de Água Casa R$ 95,90 05/06/2026 Não Paga" [ref=e188]:
              - cell "Conta de Água" [ref=e189]
              - cell "Casa" [ref=e190]
              - cell "R$ 95,90" [ref=e191]
              - cell "05/06/2026" [ref=e192]
              - cell "Não Paga" [ref=e193]:
                - generic [ref=e194]: Não Paga
            - row "Farmácia - Remédios Saúde R$ 85,00 06/06/2026 Paga" [ref=e195]:
              - cell "Farmácia - Remédios" [ref=e196]
              - cell "Saúde" [ref=e197]
              - cell "R$ 85,00" [ref=e198]
              - cell "06/06/2026" [ref=e199]
              - cell "Paga" [ref=e200]:
                - generic [ref=e201]: Paga
            - row "Internet Fibra Casa R$ 150,00 07/06/2026 Não Paga" [ref=e202]:
              - cell "Internet Fibra" [ref=e203]
              - cell "Casa" [ref=e204]
              - cell "R$ 150,00" [ref=e205]
              - cell "07/06/2026" [ref=e206]
              - cell "Não Paga" [ref=e207]:
                - generic [ref=e208]: Não Paga
            - row "<script>alert(\"Ataque XSS\")</script> Casa R$ 100,00 16/06/2026 Paga" [ref=e209]:
              - cell "<script>alert(\"Ataque XSS\")</script>" [ref=e210]
              - cell "Casa" [ref=e211]
              - cell "R$ 100,00" [ref=e212]
              - cell "16/06/2026" [ref=e213]
              - cell "Paga" [ref=e214]:
                - generic [ref=e215]: Paga
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('CT10 Validação de Estado Vazio: Deve exibir feedback adequado quando a geração do relatório não retornar dados', async ({ page }) => {
  4  | 
  5  |   // 1. Força a rota de login
  6  |   await page.goto('http://127.0.0.1:8000/auth/login');
  7  |   await page.waitForLoadState('networkidle');
  8  | 
  9  |   // Fazemos login com as credenciais padrão do seeder
  10 |   await page.fill('input[name="email"]', 'user@mail.com');
  11 |   await page.fill('input[name="password"]', '12345678');
  12 |   await page.click('button[type="submit"]');
  13 |   await page.waitForLoadState('networkidle');
  14 | 
  15 |   // 2. Navega direto para a tela de Relatórios
  16 |   await page.goto('http://127.0.0.1:8000/relatorio');
  17 |   await page.waitForLoadState('networkidle');
  18 | 
  19 |   // 3. Clica direto em Gerar com o que estiver na tela
  20 |   // Como o sistema não está tratando o estado vazio, ele vai cair no catch
  21 |   await page.click('button:has-text("Gerar")');
  22 |   await page.waitForLoadState('networkidle');
  23 | 
  24 |   // 4. Validação com o Tratamento de Erro personalizado 
  25 |   try {
  26 |     const mensagemVazia = page.locator('text="Nenhum lançamento encontrado para o período selecionado."');
  27 |     // Espera até 3 segundos para ver se a mensagem de aviso aparece
  28 |     await expect(mensagemVazia).toBeVisible({ timeout: 3000 });
  29 |   } catch (error) {
  30 |     // Como a mensagem NÃO vai aparecer, o teste vai parar aqui e printar a mensagem no terminal!
  31 |     console.error('\n❌ [ERRO DE USABILIDADE]: O teste falhou. Não há dados, mas o usuário não foi notificado!');
> 32 |     throw new Error('O sistema não exibiu a mensagem de feedback de estado vazio para o usuário.');
     |           ^ Error: O sistema não exibiu a mensagem de feedback de estado vazio para o usuário.
  33 |   }
  34 | 
  35 |   // 5. Validação complementar dos contadores (Só rodaria se o try passasse)
  36 |   await expect(page.locator('text="Total de Lançamentos"').locator('..').locator('span').nth(1)).hasText('0');
  37 |   await expect(page.locator('text="Pagas"').locator('..').locator('span').nth(1)).hasText('0');
  38 |   await expect(page.locator('text="Não Pagas"').locator('..').locator('span').nth(1)).hasText('0');
  39 | });
```