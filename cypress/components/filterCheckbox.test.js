import { mount } from '@cypress/react';
import FilterCheckbox from 'components/FilterCheckbox/FilterCheckbox';

const testList = [
  {
    value: '1',
    label: 'Moins d\'un an',
    isChecked: false,
    isDisabled: false,
  },
  {
    value: '2',
    label: '1-2 ans',
    isChecked: false,
    isDisabled: false,
  },
  {
    value: '3',
    label: '3-5 ans',
    isChecked: false,
    isDisabled: false,
  },
];

const DEFAULT_PROPS = {
  list: testList,
  label:"Année d'expérience professionelle",
};

describe('Test the default props of FilterCheckbox component', () => {
  it('Should have a label has list title', () => {
    mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_filterCheckbox_"] > label').should('have.text',  DEFAULT_PROPS.label);
  });
});

describe('Test all checkbox of the list', () => {
  testList.forEach(checkbox => {
    it('Should have checkboxs placed by value order', () => {
      mount(<FilterCheckbox {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_checkbox_"] > label').contains(checkbox.label);
    });
  });
});