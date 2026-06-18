# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\acesso-seguranca.spec.js >> CT01 Segurança: Deve bloquear acesso a /dashboard sem autenticação (CT03)
- Location: test\acesso-seguranca.spec.js:15:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "http://127.0.0.1:8000/dashboard", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | // Lista com todas as rotas protegidas 
  4  | const rotasProtegidas = [
  5  |   '/dashboard',
  6  |   '/lancamentos',
  7  |   '/relatorio',
  8  |   '/calculadora'
  9  | ];
  10 | 
  11 | // Loop que cria um teste para cada rota da lista
  12 | for (const rota of rotasProtegidas) {
  13 |   
  14 |   // O nome do teste muda dinamicamente 
  15 |   test(`CT01 Segurança: Deve bloquear acesso a ${rota} sem autenticação (CT03)`, async ({ page }) => {
  16 |     
  17 |     // Acessa a rota atual do loop
> 18 |     await page.goto(`http://127.0.0.1:8000${rota}`);
     |                ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  19 | 
  20 |     // Valida se foi jogado para o login
  21 |     await expect(page).toHaveURL(/.*login/);
  22 |   });
  23 |   
  24 | }
```