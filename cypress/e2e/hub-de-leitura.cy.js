describe('Hub de Leitura - Cadastro', () => {
  const baseUrl = 'http://localhost:3000'

  it('CT-002 - Cenário positivo: cadastro com dados válidos', () => {
    const email = `ana.silva.${Date.now()}@example.com`
    cy.visit(`${baseUrl}/register.html`)

    cy.get('form#register-form').should('be.visible').within(() => {
      cy.get('input[name*="nome"], input[id*="nome"], input[placeholder*="nome"]').first().type('Ana Silva')
      cy.get('input[type="email"]').first().type(email)
      cy.get('input[type="password"]').first().type('SenhaForte123!')
      cy.get('input[name*="confirm"], input[id*="confirm"], input[placeholder*="confirm"]').first().type('SenhaForte123!')
      cy.get('input[type="checkbox"]').check()
      cy.get('#register-btn').click()
    })

    cy.url({ timeout: 10000 }).should('include', 'dashboard')
    cy.contains(/Olá|Usuário/i).should('be.visible')
  })

  it('CT-003 - Cenário negativo: cadastro com e-mail inválido e senha fraca', () => {
    cy.visit(`${baseUrl}/register.html`)

    cy.get('form#register-form').should('be.visible').within(() => {
      cy.get('input[name*="nome"], input[id*="nome"], input[placeholder*="nome"]').first().type('Carlos Souza')
      cy.get('input[type="email"]').first().type('carlos.souza@invalido')
      cy.get('input[type="password"]').first().type('123')
      cy.get('input[name*="confirm"], input[id*="confirm"], input[placeholder*="confirm"]').first().type('123')
      cy.get('input[type="checkbox"]').check()
      cy.get('#register-btn').click()
    })

    cy.contains(/inválido|senha fraca|senha deve|erro/i, { timeout: 10000 }).should('be.visible')
  })
})