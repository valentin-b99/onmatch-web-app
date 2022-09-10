describe('Navigation', () => {
  it('should visit applications page', () => {
    cy.visit('/applications');
  });
});
    
describe('Test content', () => {
  it('should have proper topbar button text', () => {
    cy.visit('/applications');
    cy.contains('Créer une nouvelle offre');
  });
  
  it('should have proper french skillText', () => {
    cy.visit('/applications');
    cy.contains('Compétence requises');
  });
});
      