describe('QA Challenge - Faculdade Exemplo', () => {

  beforeEach(() => {
    cy.visit('/certificacao');
    cy.wait(2000);
  });

  it('CT01 - Page should not contain placeholder text (Lorem Ipsum)', () => {
    cy.contains('Quero me certificar').should('be.visible');
    cy.contains(/Lorem Ipsum/i).should('not.exist');
  });

  it('CT02 - Course cards should not have typos in the CTA', () => {
    cy.contains('Curso: Molestie').should('be.visible');
    cy.contains('Salba mais').should('not.exist');
    cy.contains('Saiba mais').should('exist');
  });

  it('CT03 - Should show validation errors when submitting an empty form', () => {
    cy.get('#rbBtnNext').should('have.attr', 'disabled');

    cy.get('input[name="pessoa.emailPrincipal"]').type('invalid').blur();
    cy.get('input[name="pessoa.emailPrincipal"]').parent().find('span[name="validationMessage"]').invoke('text').should('not.be.empty');
  });

  it('CT04 - Form submission should succeed without API errors', () => {
    cy.get('input[name="pessoa.nome"]').type('QA Tester Cypress');
    cy.get('input.iti__tel-input').type('11999999999');
    cy.get('input[name="pessoa.emailPrincipal"]').type('qa.tester@exemplo.com');
    cy.get('input[name="pessoa.emailPrincipal"]').blur();

    cy.wait(1000);
    cy.get('#rbBtnNext').should('not.have.attr', 'disabled');
    cy.get('#rbBtnNext').click({ force: true });

    cy.get('#rbFormEtapa2').should('not.have.class', 'rbInvisibleForm');
    cy.contains('Queremos saber mais sobre você').should('be.visible');
  });

  it('CT05 - Secondary CTA should link to the correct domain', () => {
    cy.get('a').contains('Quero me certificar').each(($el) => {
      cy.wrap($el).closest('a').should('have.attr', 'href').and('include', 'rubeus.com.br');
    });
  });

  it('CT06 - Footer social media links should point to correct targets', () => {
    cy.get('a[href*="facebook.com/CanalRubeus"]').should('exist');
    cy.get('a[href*="instagram.com/canalrubeus"]').should('exist');
    cy.get('a[href*="linkedin.com/company/rubeus"]').should('exist');
    cy.get('a[href*="tiktok.com/@rubeusoficial"]').should('exist');
  });

  it('CT07 - Course cards CTA buttons should have an href for navigation', () => {
    cy.contains('Curso: Molestie').should('be.visible');
    cy.contains('Curso: Molestie')
      .parents('.gjs-cell').first()
      .find('a')
      .should('be.visible')
      .and('have.attr', 'href');
  });
});

