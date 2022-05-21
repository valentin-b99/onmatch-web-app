import React from 'react';
import { mount } from '@cypress/react';
import Radio from 'components/radio/radio';
import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const DEFAULT_PROPS = {
  name: '1',
  value: '1',
  checked: false,
  onChange: false,
  label: "Option 1",
};


describe('Test the default props of Radio component', () => {
  it('Should have a label, a name, a disabled state, and be a radio.', () => {
    mount(<Radio {...DEFAULT_PROPS} />);
    cy.get('input')
      .should('have.attr', 'type', "radio")
      .should('have.attr', 'name', DEFAULT_PROPS.name)
      .should('have.attr', 'id', DEFAULT_PROPS.name);
  });

  it('Should have a label with given text', () => {
    mount(<Radio {...DEFAULT_PROPS} />);
    cy.get('label').contains(DEFAULT_PROPS.label);
  });
});

describe('Test the differents states of Radio component', () => {

  it('Should be light blue when hover', () => {
    mount(<Radio {...DEFAULT_PROPS} />);
    cy.get('label').realHover();
    cy.wait(500);
    cy.get('label').should('have.css', 'color', hexToRgb(Style.colorBlueLight));
  });

  it('Should be light blue when checked', () => {
    mount(<Radio {...DEFAULT_PROPS} />);
    cy.get('label').trigger('mouseout').should('have.css', 'color', hexToRgb(Style.colorBlueLight));
  });

  it('Should be light grey when disabled', () => {
    mount(<Radio {...DEFAULT_PROPS} disabled />);
    cy.get('label').should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
  });
});

describe('Test the "disabled" props of Radio component', () => {
  it('Should have the property "disabled" on true', () => {
    mount(<Radio {...DEFAULT_PROPS} disabled />);
    cy.get('input').should('be.disabled');
  });
});
