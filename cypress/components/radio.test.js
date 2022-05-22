import React from 'react';
import { mount } from '@cypress/react';

import Radio from 'components/radio/radio';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const DEFAULT_PROPS = {
  name: '1',
  value: '1',
  label: 'Option 1',
};

const ALTER_LABEL = {
  name: '1',
  value: '1',
  label: 'Option 2',
};

const CHECKED_PROPS = {
  name: '1',
  value: '1',
  label: 'Option 1',
  checked: true,
};

const DISABLED_PROPS = {
  name: '1',
  value: '1',
  label: 'Option 1',
  disabled: true,
};


describe('Test the default props of Radio component', () => {
  it('Should have a id', () => {
    mount(<Radio {...DEFAULT_PROPS}/>);
    cy.get('input').should('have.attr', 'id', DEFAULT_PROPS.name);
  });
  
  it('Should have a name', () => {
    mount(<Radio {...DEFAULT_PROPS}/>);
    cy.get('label').should('have.attr', 'for', DEFAULT_PROPS.name);
  });
  
  it('Should have a grey label', () => {
    mount(<Radio {...DEFAULT_PROPS}/>);
    cy.get('label').contains(DEFAULT_PROPS.label)
      .should('have.css', 'font-size', '14px')
      .should('have.css', 'color', `${Style['colorGrey-08']}`);

    mount(<Radio {...ALTER_LABEL}/>);
    cy.get('label').contains(ALTER_LABEL.label)
      .should('have.css', 'font-size', '14px')
      .should('have.css', 'color', `${Style['colorGrey-08']}`);
  });
});

describe('Test the props of unchecked Radio component', () => {
  it('Should be grey', () => {
    mount(<Radio {...DEFAULT_PROPS}/>);
    cy.get('label').should('have.css', 'color', `${Style['colorGrey-08']}`);
  });

  it('Should have white background', () => {
    mount(<Radio {...DEFAULT_PROPS}/>);
    // cy.get('label:after').should('have.css', 'background-color', hexToRgb(Style.colorWhite));
    cy.get('label')
      .then($els => {
        // get Window reference from element 
        const win = $els[0].ownerDocument.defaultView;
        // use getComputedStyle to read the pseudo selector
        const before = win.getComputedStyle($els[0], 'before');
        // read the value of the `content` CSS property
        const contentValue = before.getPropertyValue('background-color');
        // the returned value will have double quotes around it, but this is correct
        expect(contentValue).to.eq(hexToRgb(Style.colorWhite));
      });
  });

  it('Should have a weight of 400', () => {
    mount(<Radio {...DEFAULT_PROPS}/>);
    cy.get('label').should('have.css', 'font-weight', '400');
  });

  it('Should have a label of size 14px', () => {
    mount(<Radio {...DEFAULT_PROPS}/>);
    cy.get('label').contains(DEFAULT_PROPS.label)
      .should('have.css', 'font-size', '14px');
  });
});

describe('Test the props of checked Radio component', () => {
  it('Should be light blue', () => {
    mount(<Radio {...CHECKED_PROPS}/>);
    cy.get('label').should('have.css', 'color', hexToRgb(Style.colorBlueLight));
  });

  it('Should have blue Light background', () => {
    mount(<Radio {...CHECKED_PROPS}/>);
    cy.get('label').then($els => {
      const win = $els[0].ownerDocument.defaultView;
      const before = win.getComputedStyle($els[0], 'before');
      const contentValue = before.getPropertyValue('background-color');
      expect(contentValue).to.eq(hexToRgb(Style.colorBlueLight));
    });
  });

  it('Should have a weight of 600', () => {
    mount(<Radio {...CHECKED_PROPS}/>);
    cy.get('label').should('have.css', 'font-weight', '600');
  });

  it('Should have a label of size 14px', () => {
    mount(<Radio {...CHECKED_PROPS}/>);
    cy.get('label').contains(CHECKED_PROPS.label)
      .should('have.css', 'font-size', '14px');
  });
});

describe('Test the "disabled" props of Radio component', () => {
  it('Should be blueLight', () => {
    mount(<Radio {...DISABLED_PROPS}/>);
    cy.get('label').should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
  });

  it('Should have transparent background', () => {
    mount(<Radio {...DISABLED_PROPS}/>);
    cy.get('label').should('have.css', 'background-color', 'rgba(0, 0, 0, 0)');
  });
  
  it('Should have a weight of 400', () => {
    mount(<Radio {...DISABLED_PROPS}/>);
    cy.get('label').should('have.css', 'font-weight', '400');
  });
});


describe('Test the onChange prop (click event) of Radio component', () => {
  describe('Test clic on unchecked Radio component', () => {
    it('Should turn Radio checked on clic', () => {
      mount(<Radio {...DEFAULT_PROPS}/>); 
      cy.get('label').realClick();
      cy.get('label')
        .should('have.css', 'color', hexToRgb(Style.colorBlueLight))
        .should('have.css', 'font-weight', '400'); 
    });
  });

  describe('Test clic on checked Radio component', () => {
    it('Should do nothing', () => {
      mount(<Radio {...CHECKED_PROPS}/>);
      cy.get('label').realClick();
      cy.get('label')
        .should('have.css', 'color', hexToRgb(Style.colorBlueLight))
        .should('have.css', 'font-weight', '600'); 
    });
  });

  describe('Test clic on disabled Radio component', () => {
    it('Should do nothing', () => {
      mount(<Radio {...DISABLED_PROPS}/>);
      cy.get('label').realClick();
      cy.get('label')
        .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle))
        .should('have.css', 'font-weight', '400'); 
    });
  }); 
});