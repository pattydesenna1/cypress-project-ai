# Skill: Fixture — Massa de Dados

## Objetivo
Definir como estruturar e usar dados de teste no projeto Cypress, garantindo
organização, reuso e ausência de dados hardcoded nos testes.

## Quando usar Fixture vs dado inline
- **Use fixture** quando o dado é reutilizado em mais de um teste ou describe
- **Use dado inline** apenas para valores únicos e descartáveis

## Convenção de nomeação dos arquivos
- Sempre em kebab-case: `login-admin.json`, `usuario-cadastro.json`
- Nomear pelo domínio/funcionalidade, nunca por "teste1", "dados", "mock"
- Um arquivo por domínio: `login.json`, `livros.json`, `cesta.json`

## Estrutura dos arquivos

```json
{
  "admin": {
    "email": "admin@biblioteca.com",
    "senha": "admin123"
  },
  "usuario_invalido": {
    "email": "invalido@teste.com",
    "senha": "123"
  }
}
```

## Como usar nos testes

```js
describe('Login', () => {
  before(() => {
    cy.fixture('login').as('dadosLogin')
  })

  it('Login com admin válido', function () {
    cy.visit('/login.html')
    cy.get('input[type="email"]').type(this.dadosLogin.admin.email)
    cy.get('input[type="password"]').type(this.dadosLogin.admin.senha)
    cy.get('button[type="submit"]').click()
  })
})
```

## O que nunca fazer
- ❌ Nunca colocar senha ou email hardcoded dentro do `it()`
- ❌ Nunca criar fixtures com nomes genéricos como `dados.json` ou `test.json`
- ❌ Nunca misturar dados de domínios diferentes no mesmo arquivo

## Separação por domínio
| Arquivo fixture    | Domínio             |
|--------------------|---------------------|
| `login.json`       | Autenticação        |
| `cadastro.json`    | Registro de usuário |
| `livros.json`      | Catálogo de livros  |
| `cesta.json`       | Cesta de livros     |