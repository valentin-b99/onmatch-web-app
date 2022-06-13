import { mount } from '@cypress/react';

import FilterCheckbox from 'components/FilterCheckbox/FilterCheckbox';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const DEFAULT_CHECKBOX = {
  value: '1',
  label: '1-2 ans',
  isChecked: false,
  isDisabled: false,
};

const ALTER_CHECKBOX = {
  value: '2',
  label: '3-5 ans',
  isChecked: false,
  isDisabled: false,
};

const CHECKED_CHECKBOX = {
  value: '3',
  label: '1-2 ans',
  isChecked: true,
  isDisabled: false,
};

const DISABLED_CHECKBOX = {
  value: '4',
  label: '1-2 ans',
  isChecked: false,
  isDisabled: true,
};

const checkBoxList = [
  DEFAULT_CHECKBOX,
  ALTER_CHECKBOX,
  CHECKED_CHECKBOX,
  DISABLED_CHECKBOX,
];

const DEFAULT_PROPS = {
  list: checkBoxList,
  label: 'Année d\'expérience professionelle',
};

describe('Test the default props of FilterCheckbox component', () => {
  it('Should have a label has list title', () => {
    mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_filterCheckbox_"] > label').should('have.text',  DEFAULT_PROPS.label);
  });
});

describe('Test all checkbox of the list', () => {
  it('Each hould have the right label', () => {
    mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
    checkBoxList.forEach(checkbox => {
      cy.get(`label[for*="${checkbox.value}"]`).contains(checkbox.label);
    });
  });

  describe('Test the first checkbox of the list', () => {
    it('Should have a id', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('input[id*="1"]').should('have.attr', 'id', DEFAULT_CHECKBOX.value);
    });
    
    it('Should have a name', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="1"]').should('have.attr', 'for', DEFAULT_CHECKBOX.value);
    });

    it('Should have white background', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="1"] > span').should('have.css', 'background-color', hexToRgb(Style.colorWhite));
    });

    it('Should have a weight of 500', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="1"]').should('have.css', 'font-weight', '500');
    });

    it('Should have a default text in grey and size 14px as label', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="1"]')
        .contains(DEFAULT_CHECKBOX.label)
        .should('have.css', 'font-size', '14px')
        .should('have.css', 'color', `${Style['colorGrey-08']}`);
    });   
  });
    
  describe('Test the second checkbox of the list', () => {
    it('Should have a id', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('input[id*="2"]').should('have.attr', 'id', ALTER_CHECKBOX.value);
    });
    
    it('Should have a name', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="2"]').should('have.attr', 'for', ALTER_CHECKBOX.value);
    });

    it('Should have white background', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="2"] > span').should('have.css', 'background-color', hexToRgb(Style.colorWhite));
    });

    it('Should have a weight of 500', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="2"]').should('have.css', 'font-weight', '500');
    });

    it('Should have a default text in grey and size 14px as label', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="2"]')
        .contains(ALTER_CHECKBOX.label)
        .should('have.css', 'font-size', '14px')
        .should('have.css', 'color', `${Style['colorGrey-08']}`);
    });   
  });

  describe('Test the third checkbox of the list', () => {
    it('Should have a id', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('input[id*="3"]').should('have.attr', 'id', CHECKED_CHECKBOX.value);
    });
    
    it('Should have a name', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="3"]').should('have.attr', 'for', CHECKED_CHECKBOX.value);
    });

    it('Should have transparent background', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="3"] > span').should('have.css', 'background-color', 'rgba(0, 0, 0, 0)');
    });

    it('Should have a weight of 600', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="3"]').should('have.css', 'font-weight', '600');
    });

    it('Should have a default text in bluelight as label', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="3"]')
        .contains(CHECKED_CHECKBOX.label)
        .should('have.css', 'color', hexToRgb(Style.colorBlueLight));
    });   
  });

  describe('Test the last checkbox of the list', () => {
    it('Should have a id', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('input[id*="4"]').should('have.attr', 'id', DISABLED_CHECKBOX.value);
    });
    
    it('Should have a name', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="4"]').should('have.attr', 'for', DISABLED_CHECKBOX.value);
    });

    it('Should have white background', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="4"] > span').should('have.css', 'background-color', hexToRgb(Style.colorWhite));
    });

    it('Should have a weight of 500', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="4"]').should('have.css', 'font-weight', '500');
    });

    it('Should have a default text in greyMiddle and size 14px as label', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('label[for*="4"]').contains(DISABLED_CHECKBOX.label)
        .should('have.css', 'font-size', '14px')
        .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
    });   
  });
});