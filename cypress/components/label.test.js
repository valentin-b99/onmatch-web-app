import { mount } from '@cypress/react';
import Label from 'components/label/label';
import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const DEFAULT_PROPS = {
  label: 'Epitech',
};

describe('Test the default props of Label component', () => {
  it('Should have a text', () => {
    mount(<Label {...DEFAULT_PROPS} />);
    cy.get('div[class*="_label_"]').should('have.text', DEFAULT_PROPS.label);
  });

  it('Should have rounded side border', () => {
    mount(<Label {...DEFAULT_PROPS} />);
    cy.get('div[class*="_label_"]').should('have.css', 'border-radius', '100px');
  });

  it('Should be round', () => {
    mount(<Label {...DEFAULT_PROPS} />);
    cy.get('div[class*="_label_"]').should('have.css', 'border-radius', '100px');
  });

  it('Should have a light blue border', () => {
    mount(<Label {...DEFAULT_PROPS} />);
    cy.get('div[class*="_label_"]').should('have.css', 'border-color', hexToRgb(Style.colorBlueLight));
  });

  it('Should have a default size', () => {
    mount(<Label {...DEFAULT_PROPS} />);
    cy.get('div[class*="_label_"]').should('have.css', 'padding', '10px 74px');
  });
});

describe('Test the small prop of Label component', () => {
  it('Should have a small size', () => {
    mount(<Label {...DEFAULT_PROPS} small />);
    cy.get('div[class*="_label_"]').should('have.css', 'padding', '6px 15px');
  });
});
