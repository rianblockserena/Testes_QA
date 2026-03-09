describe('Dump DOM', () => {
    it('saves the page html', () => {
        cy.visit('/site');
        cy.wait(4000);
        cy.document().then((doc) => {
            cy.writeFile('page_dom.html', doc.documentElement.innerHTML);
        });
    });
});
