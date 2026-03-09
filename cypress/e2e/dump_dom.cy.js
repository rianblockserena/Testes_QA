describe('Dump DOM', () => {
    it('saves the page html', () => {
        cy.visit('/certificacao');
        cy.wait(3000); // Wait for JS rendering
        cy.document().then((doc) => {
            cy.writeFile('page_dom.html', doc.documentElement.innerHTML);
        });
    });
});
