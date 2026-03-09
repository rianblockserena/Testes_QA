describe('QA Challenge - Faculdade Exemplo', () => {

  beforeEach(() => {
    // Navigate to the challenge site before each test
    cy.visit('/certificacao');
    // Wait for JS to render the form properly
    cy.wait(2000);
  });

  it('CT01 - Should load the page successfully and display the main hero section', () => {
    // Verifies the page loads and contains the primary CTA and some main text
    cy.contains('Quero me certificar').should('be.visible');
    cy.contains(/Lorem Ipsum/i).should('exist');
  });

  it('CT02 - Should identify the intentional typo in "Outros Cursos" section', () => {
    // Scroll and check for the 'Salba mais' typo 
    cy.contains('Salba mais').scrollIntoView().should('be.visible');
  });

  it('CT03 - Should show validation errors when submitting an empty form', () => {
    // The Submit button has "Avançar" text
    // It should be disabled initially, if the page implements form validation correctly
    cy.get('#rbBtnNext').should('have.attr', 'disabled');
    
    // Type an invalid email and click out to trigger JS validation
    cy.get('input[name="pessoa.emailPrincipal"]').type('invalid').blur();
    cy.get('input[name="pessoa.emailPrincipal"]').parent().find('span[name="validationMessage"]').invoke('text').should('not.be.empty');
  });

  it('CT04 - Should successfully advance when filling the form correctly', () => {
    // Intercept the API call to mock a successful form submission validation
    cy.intercept('PATCH', '/api/v2/sendData*', { 
      statusCode: 200, 
      body: { 
        success: true, 
        data: {},
        mensagem: "ok"
      } 
    }).as('sendData');

    cy.get('input[name="pessoa.nome"]').type('QA Tester Cypress');
    cy.get('input.iti__tel-input').type('11999999999');
    cy.get('input[name="pessoa.emailPrincipal"]').type('qa.tester@exemplo.com');
    // Blur to trigger custom JS validation
    cy.get('input[name="pessoa.emailPrincipal"]').blur();
    
    // Wait a brief moment for the JS to validate and enable the button
    cy.wait(1000);
    cy.get('#rbBtnNext').should('not.have.attr', 'disabled');
    cy.get('#rbBtnNext').click({ force: true });
    
    // Wait for the mocked API request to complete
    cy.wait('@sendData');
    cy.wait(1000);
    
    // Validate that it moved to the next step
    cy.get('#rbFormEtapa2').should('not.have.class', 'rbInvisibleForm');
    cy.contains('Queremos saber mais sobre você').should('be.visible');
  });

  it('CT05 - Secondary CTA should link to the correct domain', () => {
    // The "Quero me certificar" buttons
    cy.contains('Quero me certificar').closest('a').should('have.attr', 'href').and('include', 'rubeus.com.br');
  });

  it('CT06 - Footer social media links should exist', () => {
    // Asserting the links in the footer based on their destination URLs
    cy.get('a[href*="facebook.com/CanalRubeus"]').should('exist');
    cy.get('a[href*="instagram.com/canalrubeus"]').should('exist');
    cy.get('a[href*="linkedin.com/company/rubeus"]').should('exist');
    cy.get('a[href*="tiktok.com/@rubeusoficial"]').should('exist');
  });

  it('CT07 - Should display course cards with CTA buttons', () => {
    cy.contains('Curso: Molestie').should('be.visible');
    // Ensure the CTA button is present in the course section. Notice that it
    // contains a typo 'Salba' and intentionally lacks an href attribute.
    cy.contains('a', 'Salba mais')
      .should('be.visible')
      .and('not.have.attr', 'href');
  });
});
