import { useState } from 'react';
import { mount } from '@cypress/react';
import { hexToRgb } from 'utils/formatTools';

import Checkbox from 'components/checkbox/checkbox';
import Style from 'styles/_variables.module.scss';

const DEFAULT_PROPS = {
  label: '1-2 ans',
  name: 'Développeur',
  disabled: false,
};

const ALTER_LABEL = {
  label: '3-5 ans',
  name: 'Développeur',
  disabled: false,
};

const CHECKED_PROPS = {
  label: '1-2 ans',
  name: 'Développeur',
  disabled: false,
  checked: true,
};

const DISABLED_PROPS = {
  label: '1-2 ans',
  name: 'Développeur',
  disabled: true,
};

describe('Test the default props of CheckBox component', () => {
  it('Should have a id', () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('input').should('have.attr', 'id', DEFAULT_PROPS.name);
  });
  
  it('Should have a name', () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('label').should('have.attr', 'for', DEFAULT_PROPS.name);
  });
  
  it('Should have a label', () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('label').contains(DEFAULT_PROPS.label)
      .should('have.css', 'font-size', '14px')
      .should('have.css', 'color', `${Style['colorGrey-08']}`);

    mount(<Checkbox {...ALTER_LABEL}/>);
    cy.get('label').contains(ALTER_LABEL.label)
      .should('have.css', 'font-size', '14px')
      .should('have.css', 'color', `${Style['colorGrey-08']}`);
  });
});

describe('Test the checked prop of CheckBox component when on false', () => {
  it('Should be grey', () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('label').should('have.css', 'color', `${Style['colorGrey-08']}`);
  });

  it('Should have white background', () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('span').should('have.css', 'background-color', hexToRgb(Style.colorWhite));
  });

  it('Should have a weight of 500', () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('label').should('have.css', 'font-weight', '500');
  });

  it('Should have a label', () => {
    mount(<Checkbox {...DEFAULT_PROPS}/>);
    cy.get('label').contains(DEFAULT_PROPS.label);
  });
});
  
describe('Test the checked prop of CheckBox component when on true', () => {
  it('Should be blueLight', () => {
    mount(<Checkbox {...CHECKED_PROPS}/>);
    cy.get('label').should('have.css', 'color', hexToRgb(Style.colorBlueLight));
  });

  it('Should have transparent background', () => {
    mount(<Checkbox {...CHECKED_PROPS}/>);
    cy.get('label').should('have.css', 'background-color', 'rgba(0, 0, 0, 0)');
  });

  it('Should have a weight of 600', () => {
    mount(<Checkbox {...CHECKED_PROPS}/>);
    cy.get('label').should('have.css', 'font-weight', '600');
  });

  it('Should have a label', () => {
    mount(<Checkbox {...CHECKED_PROPS}/>);
    cy.get('label').contains(CHECKED_PROPS.label);
  });
});

describe('Test the "disabled" props of Checkbox component', () => {
  it('Should be blueLight', () => {
    mount(<Checkbox {...DISABLED_PROPS}/>);
    cy.get('label').should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
  });

  it('Should have transparent background', () => {
    mount(<Checkbox {...DISABLED_PROPS}/>);
    cy.get('label').should('have.css', 'background-color', 'rgba(0, 0, 0, 0)');
  });
  
  it('Should have a weight of 500', () => {
    mount(<Checkbox {...DISABLED_PROPS}/>);
    cy.get('label').should('have.css', 'font-weight', '500');
  });
});

describe('Test the onChange prop (click event) of Checkbox component', () => {
  describe('Test clic on unchecked Checkbox component', () => {
    it('Should turn component into checked one when clic on label', () => {
      mount(<Checkbox {...DEFAULT_PROPS}/>);
      cy.get('label').click({ multiple: true })
        .should('have.css', 'color', hexToRgb(Style.colorBlueLight))
        .should('have.css', 'font-weight', '600');
      cy.get('span').should('have.css', 'background-color', 'rgba(0, 0, 0, 0)');
    });
  });

  describe('Test clic on checked Checkbox component', () => {
    it('Should turn component into unchecked one when clic on label', () => {
      mount(<Checkbox {...CHECKED_PROPS}/>);
      cy.get('label').click({ multiple: true })
        .should('have.css', 'color', `${Style['colorGrey-08']}`)
        .should('have.css', 'font-weight', '500');
      cy.get('span').should('have.css', 'background-color', hexToRgb(Style.colorWhite));
    });
  });

  describe('Test clic on disabled Checkbox component', () => {
    it('Should do nothing', () => {
      mount(<Checkbox {...DISABLED_PROPS}/>);
      cy.get('label').click({ multiple: true })
        .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle))
        .should('have.css', 'font-weight', '500');
      cy.get('span').should('have.css', 'background-color', hexToRgb(Style.colorWhite));
    });
  });
});