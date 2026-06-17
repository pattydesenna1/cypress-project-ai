describe('Login', () => {
  it('CT-001 - Login com credenciais válidas de administrador', () => {
    // Acessar a aplicação
    cy.visit('http://localhost:3000')

    // Abrir o formulário de login
    cy.contains('button, a, [role="button"]', /Entrar/i).first().click()

    // Preencher o formulário de login
    cy.get('form').should('be.visible').within(() => {
      cy.get(
        'input[type="email"],' +
        'input[name*="email"],' +
        'input[id*="email"],' +
        'input[placeholder*="email"],' +
        'input[placeholder*="E-mail"],' +
        'input[aria-label*="email"],' +
        'input[aria-label*="E-mail"]'
      ).first().type('admin@biblioteca.com')

      cy.get(
        'input[type="password"],' +
        'input[name*="senha"],' +
        'input[id*="senha"],' +
        'input[placeholder*="senha"],' +
        'input[placeholder*="Senha"],' +
        'input[aria-label*="senha"],' +
        'input[aria-label*="Senha"],' +
        'input[name*="password"],' +
        'input[id*="password"],' +
        'input[placeholder*="password"],' +
        'input[aria-label*="password"]'
      ).first().type('admin123')

      cy.contains('button, [role="button"]', /Entrar/i).click()
    })

    //desafio
    cy.get('.modal-footer > .btn', { timeout: 5000}).click ({ force: true})
  }) 
})