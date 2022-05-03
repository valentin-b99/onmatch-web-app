import { mount } from '@cypress/react';
import { hexToRgb } from 'utils/formatTools';

import Checkbox from 'components/checkbox/checkbox';
import Style from 'styles/_variables.module.scss';

const DEFAULT_PROPS = {
  label: '1-2 ans',
  name: 'Développeur',
  disabled: false,
};

describe('Test the default props of CheckBox component', () => {
  it('Should have a label, a checked state, a name, and is not disabled',  () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('input').should('have.attr', 'name', DEFAULT_PROPS.name);
    cy.get('input').should('have.attr', 'id', DEFAULT_PROPS.name);
  });

  it('Should have a label with given text', () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('label').contains(DEFAULT_PROPS.label);
  });
});

describe('Test the differents states of CheckBox component', () => {
  it('Should be light blue when checked', () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('label').click({ forced: true });
    cy.get('label').should('have.css', 'color', hexToRgb(Style.colorBlueLight));
  });

  it('Should be light grey when disabled', () => {
    mount(<Checkbox {...DEFAULT_PROPS} disabled/>);
    cy.get('label').should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
  });
});

describe('Test the "disabled" props of Checkbox component', () => {
  it('Should have the property "disabled" on true', () => {
    mount(<Checkbox {...DEFAULT_PROPS} disabled/>);
    cy.get('input').should('be.disabled');
  });
});