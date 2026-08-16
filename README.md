# Meu Projeto Playwright

Este repositório contém os testes automatizados utilizando [Playwright](https://playwright.dev/) com TypeScript.

## 📋 Pré-requisitos

Antes de iniciar, garanta que você possui instalado em sua máquina:
- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- [npm](https://www.npmjs.com/) (geralmente instalado junto com o Node.js)

## 🚀 Instalação

1. Clone o repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd meu-projeto-playwright
   ```

2. Instale as dependências do projeto:
   ```bash
   npm install
   ```

3. Instale os navegadores suportados pelo Playwright:
   ```bash
   npx playwright install
   ```

## 🧪 Executando os Testes

Você pode executar os testes de diversas maneiras:

- **Executar todos os testes no modo headless (sem interface gráfica):**
  ```bash
  npx playwright test
  ```

- **Executar os testes no modo UI (interface interativa do Playwright):**
  ```bash
  npx playwright test --ui
  ```

- **Executar os testes com o navegador visível (headed mode):**
  ```bash
  npx playwright test --headed
  ```

- **Executar um arquivo de teste específico:**
  ```bash
  npx playwright test tests/exemplo.spec.ts
  ```

## 📊 Relatórios

Após a execução dos testes, você pode visualizar o relatório HTML gerado executando:

```bash
npx playwright show-report
```

## 📁 Estrutura do Projeto

```text
meu-projeto-playwright/
├── .github/              # Workflows e configurações do GitHub CI/CD
├── tests/                # Arquivos de testes automatizados
├── support/              # Funções auxiliares, fixtures e seletores
├── playwright.config.ts  # Arquivo de configuração principal do Playwright
├── package.json          # Dependências e scripts do projeto
├── .gitignore            # Arquivos e diretórios ignorados pelo Git
└── README.md             # Documentação do projeto
```
