import { mount } from '@cypress/react';
import Label from 'components/label/label';

const DEFAULT_PROPS = {
  label: 'Epitech',
};

describe('Test the default props of Avatar component', () => {
  it('Should have a label', () => {
    mount(<Label {...DEFAULT_PROPS} />);
    cy.get('div[class*="_label_"]').should('have.text', DEFAULT_PROPS.label);
  });

  it('Should have rounded side border', () => {
    mount(<Label {...DEFAULT_PROPS} />);
    cy.get('div[class*="_label_"]').should('have.css', 'border-radius', '100px');
  });

  it('Should have a blue border', () => {
    mount(<Label {...DEFAULT_PROPS} />);
    cy.get('div[class*="_label_"]').should('have.css', 'border-radius', '100px');
  });
});

describe('Test the small prop of Label component', () => {
  it('Should have a default size', () => {
    mount(<Label {...DEFAULT_PROPS} />);
    cy.get('div[class*="_label_"]').should('have.css', 'padding', '10px 74px');
  });
  it('Should have a small size', () => {
    mount(<Label {...DEFAULT_PROPS} small />);
    cy.get('div[class*="_label_"]').should('have.css', 'padding', '6px 15px');
  });
});
