# 🧪 Automação de Testes com Cypress – BugBank

Este projeto contém testes automatizados end-to-end (E2E) utilizando **Cypress**, aplicados no sistema **BugBank**.  
O objetivo é validar os principais fluxos da aplicação, como **login** e **registro de usuário**, seguindo boas práticas de automação, organização e manutenção.

---

## 📌 Tecnologias utilizadas

- [Cypress](https://www.cypress.io/)
- JavaScript
- Node.js
- Page Object Model (POM)

---

## 📁 Estrutura do projeto


### 📂 Descrição das pastas

- **e2e** → Arquivos de teste
- **pages** → Page Objects (ações e seletores das páginas)
- **fixtures** → Seletores e dados estáticos
- **cypress.env.json** → Variáveis de ambiente (credenciais e dados de teste)

---

## 🌐 Sistema testado

Aplicação BugBank:  
https://bugbank.netlify.app


---

## ⚙️ Pré-requisitos

Antes de começar, você precisa ter instalado:

- Node.js (versão LTS recomendada)
- Git


---

## ⬇️ Como baixar o projeto

Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>

Entre na pasta do projeto:

cd nome-do-projeto


Instale as dependências:

npm install

▶️ Como rodar os testes
🖥️ Abrir o Cypress (modo interativo)
npx cypress open


Depois, selecione:

E2E Testing

Navegador

Teste desejado

Rodar os testes em modo headless
npx cypress run