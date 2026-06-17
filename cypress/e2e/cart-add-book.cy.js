describe('Adicionar Livro à Cesta', () => {
  const baseUrl = 'http://localhost:3000'

  beforeEach(() => {
    cy.visit(`${baseUrl}/login.html`)
    cy.get('input[type="email"]').type('admin@biblioteca.com')
    cy.get('input[type="password"]').type('admin123')
    cy.get('button[type="submit"], #login-btn').click()
    cy.url({ timeout: 10000 }).should('include', 'dashboard')
  })

  // ✅ Fluxo positivo 1
  it('CT-001 - Deve navegar para o catálogo com sucesso', () => {
    cy.visit(`${baseUrl}/catalog.html`)
    cy.get('body').should('be.visible')
    cy.contains(/livro|catálogo|título/i).should('be.visible')
  })

  // ✅ Fluxo positivo 2
  it('CT-002 - Deve exibir a cesta de livros após acessar', () => {
    cy.visit(`${baseUrl}/cart.html`)
    cy.get('body').should('be.visible')
    cy.contains(/cesta|reserva|livros/i).should('be.visible')
  })

  // ❌ Fluxo negativo 1
  it('CT-003 - Não deve acessar a cesta sem estar logado', () => {
    cy.clearCookies()
    cy.clearLocalStorage()
    cy.visit(`${baseUrl}/cart.html`)
    cy.url().should('not.include', 'cart')
  })

  // ❌ Fluxo negativo 2
  it('CT-004 - Deve redirecionar para login ao acessar página protegida sem sessão', () => {
    cy.clearCookies()
    cy.clearLocalStorage()
    cy.visit(`${baseUrl}/admin-dashboard.html`)
    cy.url().should('include', 'login')
  })
})