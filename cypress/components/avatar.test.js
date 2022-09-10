import { mount } from '@cypress/react';
import React from 'react';
import { hexToRgb } from 'utils/formatTools';
import Avatar from 'components/avatar/avatar';
import Style from 'styles/_variables.module.scss';
import 'cypress-file-upload';

const DEFAULT_PROPS = {
  name: 'Julien Leclerc',
  src: 'https://i.imgur.com/fttbGKi.png',
};

const handleEdit = file => {
  const avatar = document.querySelector('img');
  const reader = new FileReader;

  if (file) {
    reader.readAsDataURL(file);
  }
  reader.onloadend = () => {
    avatar.src = reader.result;
  };
};

describe('Test the default props of Avatar component', () => {
  it('Should have an image, an alternative name and rounded corner', () => {
    mount(<Avatar {...DEFAULT_PROPS} />);
    cy.get('img').should('have.attr', 'src', DEFAULT_PROPS.src);
    cy.get('img').should('have.attr', 'alt', DEFAULT_PROPS.name);
    cy.get('img').should('have.css', 'border-radius', '50%');
  });

  it('Should have a default "small" size', () => {
    mount(<Avatar {...DEFAULT_PROPS} />);
    cy.get('div[class*="_avatar_"]').invoke('outerWidth').should('eq', 50);
    cy.get('div[class*="_avatar_"]').invoke('outerHeight').should('eq', 50);
  });
});


describe('Test the size prop of Avatar component', () => {
  it('Should have a "small" size', () => {
    mount(<Avatar {...DEFAULT_PROPS} size="small" />);
    cy.get('div[class*="_avatar_"]').invoke('outerWidth').should('eq', 50);
    cy.get('div[class*="_avatar_"]').invoke('outerHeight').should('eq', 50);
  });

  it('Should have a "medium" size', () => {
    mount(<Avatar {...DEFAULT_PROPS} size="medium"  />);
    cy.get('div[class*="_avatar_"]').invoke('outerWidth').should('eq', 100);
    cy.get('div[class*="_avatar_"]').invoke('outerHeight').should('eq', 100);
  });

  it('Should have a "large" size', () => {
    mount(<Avatar {...DEFAULT_PROPS} size="large" />);
    cy.get('div[class*="_avatar_"]').invoke('outerWidth').should('eq', 125);
    cy.get('div[class*="_avatar_"]').invoke('outerHeight').should('eq', 125);
  });
});


describe('Test the status prop of Avatar component', () => {
  it('Should have the "connected" status', () => {
    mount(<Avatar {...DEFAULT_PROPS} status="connected" />);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerWidth').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerHeight').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorGreen))
      .should('have.css', 'bottom', '0px')
      .should('have.css', 'right', '0px')
      .should('have.css', 'border-radius', '50%');
  });

  it('Should have the "absent" status', () => {
    mount(<Avatar {...DEFAULT_PROPS} status="absent" />);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerWidth').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerHeight').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorOrange))
      .should('have.css', 'bottom', '0px')
      .should('have.css', 'right', '0px')
      .should('have.css', 'border-radius', '50%');
  });

  it('Should have the "busy" status', () => {
    mount(<Avatar {...DEFAULT_PROPS} status="busy" />);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerWidth').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerHeight').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorRed))
      .should('have.css', 'bottom', '0px')
      .should('have.css', 'right', '0px')
      .should('have.css', 'border-radius', '50%');
  });

  it('Should have the "disconnected" status', () => {
    mount(<Avatar {...DEFAULT_PROPS} status="disconnected" />);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerWidth').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]').invoke('outerHeight').should('eq', 17);
    cy.get('div[class*="_avatar_"] > span[class*="_status_"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorGreyMiddle))
      .should('have.css', 'bottom', '0px')
      .should('have.css', 'right', '0px')
      .should('have.css', 'border-radius', '50%');
  });
});


describe('Test the handleEdit prop of Avatar component', () => {
  it('Should have an edit button with pen icon', () => {
    mount(<Avatar {...DEFAULT_PROPS} size="large" handleEdit/>);
    cy.get('div[class*="_avatar_"] > div[class*="_edit_"] > button[type="button"]')
      .invoke('outerWidth')
      .should('eq', 30);
    cy.get('div[class*="_avatar_"] > div[class*="_edit_"] > button[type="button"]')
      .invoke('outerHeight')
      .should('eq', 30);
    cy.get('div[class*="_avatar_"] > div[class*="_edit_"] > button[type="button"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorWhite))
      .should('have.css', 'top', '10px')
      .should('have.css', 'right', '0px')
      .should('have.css', 'border-radius', '50%');
    cy.get('div[class*="_avatar_"] > div[class*="_edit_"] > button[type="button"]').children('i')
      .should('have.class', 'omi-pen');
  });

  it('Should have different background on hover', () => {
    mount(<Avatar {...DEFAULT_PROPS} size="large" handleEdit/>);

    cy.get('div[class*="_avatar_"] > div[class*="_edit_"] > button[type="button"]').realHover();
    cy.wait(200);
    cy.get('div[class*="_avatar_"] > div[class*="_edit_"] > button[type="button"]')
      .should('have.css', 'background-color', hexToRgb(Style.colorGreyLight));
  });

  // check if picture's data has been attached to the input.
  // TODO : check API's link : https://www.npmjs.com/package/cypress-file-upload#api
  it('Should edit picture on clic', () => {
    mount(<Avatar {...DEFAULT_PROPS} size="large" handleEdit={handleEdit}/>);

    cy.fixture('altAvatar.png').then(fileContent => {
      cy.get('input[type="file"]').attachFile({
        fileContent: fileContent.toString(),
        fileName: 'altAvatar.png',
        mimeType: 'image/png',
      });
    }); 
  });
});
