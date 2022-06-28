import React from 'react';
import { mount } from '@cypress/react';

import ApplicationsPage from 'components/pages/applications/applications';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const DEFAULT_PROPS = {
  id: 1,
  avatar: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
  status: 'new',
  time: 'il y a 48 minutes',
  title: 'Développeur web fullstack',
  route: '#/1',
  companyName: 'Tales',
  city: 'Aix-en-Provence',
  description:
      'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.'
      + 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires,'
      + 'espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',

  details: [
    {
      id: 1,
      text: 'Type de Contrat',
      label: 'CDD',
    },
    {
      id: 2,
      text: 'Prise de poste',
      label: 'Immédiate',
    },
    {
      id: 3,
      text: 'Formation',
      label: 'BAC+4',
    },
    {
      id: 4,
      text: 'Expérience',
      label: 'Développement Web: 1 an',
    },
    {
      id: 5,
      text: 'Salaire (en euros)',
      label: '25K/30K annuel',
    },
  ],
  skills: [
    {
      id: 1,
      icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png',
      title: 'React',
    },
    {
      id: 2,
      icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
      title: 'PHP',
    },
    {
      id: 3,
      icon: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
      title: 'Node',
    },
    {
      id: 4,
      icon: 'https://i.imgur.com/6hLcxfc.png',
      title: 'Anglais',
      subtitle: 'Courant',
    },
  ],
  questions: [
    {
      id: 1,
      text: 'Présentez vous brièvement.',
    },
    {
      id: 2,
      text: 'Présentez vos diplômes.',
    },
  ],
};

describe('Tests the default props of Applications page', () => {
  describe('Tests of avatar', () => {
    it('Should have an rounded image', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('img')
        .should('have.attr', 'src', DEFAULT_PROPS.avatar)
        .should('have.css', 'border-radius', '50%');
    });
  });
  
  describe('Tests of name of the company', () => {
    it('Should contain a name ', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_name_"]').contains(DEFAULT_PROPS.companyName);
    });

    it('Should be bolder with a size of 18px ', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_name_"]')
        .should('have.css', 'font-size', '24px')
        .should('have.css', 'font-weight', '700');
    });
  });

  describe('Tests of city', () => {
    it('Should contain the name of the city', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_localisation_"]').contains(DEFAULT_PROPS.city);
    });

    it('Should be grey with a size of 14px ', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_localisation_"]')
        .should('have.css', 'font-size', '14px')
        .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
    });
  });

  describe('Tests of title', () => {
    it('Should contain the title', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_title_"]').contains(DEFAULT_PROPS.title);
    });

    it('Should be bolder with a size of 18px ', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_title_"]')
        .should('have.css', 'font-size', '24px')
        .should('have.css', 'font-weight', '700');
    });
  });

  describe('Tests of description', () => {
    it('Should contain the description', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_description_"]').contains(DEFAULT_PROPS.description);
    });

    it('Should be grey with a size of 13px ', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_description_"]')
        .should('have.css', 'font-size', '13px')
        .should('have.css', 'color', hexToRgb(Style.colorGreyMiddle));
    });
  });
  
  describe('Tests of details', () => {
    it('Text should have a size of 14px', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="offers"]').should('have.css', 'font-size', '16px');
    });

    it('Each should have the right text', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.details.forEach(info => {
        cy.get('div[class*="offers"]').contains(info.text);
      });
    });

    it('Each should have the right label', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.details.forEach(info => {
        cy.get('div[class*="offers"]').contains(info.label);
      });
    });
  });

  describe('Tests of skills', () => {
    it('Text should have a skillText with a size of 14px', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_skillText_"]')
        .contains('Compétence requises')
        .should('have.css', 'font-size', '16px');
    });

    it('Should have an rounded image', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_skillCard_"] > div[class*="_icon_"]')
        .should('have.css', 'border-radius', '50%');
    });

    it('Each can have a title', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.skills.forEach(skill => {
        cy.get('div[class*="title"]').contains(skill.title);
      });
    });
  });
  
  describe('Test the status', () => {
    it('Should have a "new" status displaying a green "Candidature en attente"', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="_statusNew_"').should('have.css', 'color', hexToRgb(Style.colorGreen));
      cy.get('div[class*="_statusNew_"').contains('Candidature en attente');
    });
    
    it('Should have a "current" status displaying a orange "Pré-entretien visionné"', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS} status="current"/>);
      cy.get('div[class*="_statusCurrent_"').should('have.css', 'color', hexToRgb(Style.colorOrange));
      cy.get('div[class*="_statusCurrent_"').contains('Pré-entretien visionné');
    });

    it('Should have a last status displaying a red "Candidature refusée"', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS} status="expired"/>);
      cy.get('div[class*="_statusExpired_"').should('have.css', 'color', hexToRgb(Style.colorRed));
      cy.get('div[class*="_statusExpired_"').contains('Candidature refusée');
    }); 
  });

  describe('Test the questions', () => {
    it('Should have "Pré-entretien:" above qustions', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      cy.get('div[class*="questionText"]')
        .contains('Pré-entretien:');
      cy.get('div[class*="questionText"]')
        .should('have.css', 'font-size', '18px')
        .should('have.css', 'font-weight', '700');
    });
    
    it('Each should have the right id', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.questions.forEach(question => {
        cy.get('div[class*="questionCard"] > div[class*="title"]')
          .contains(`Question ${question.id}:`);
        cy.get('div[class*="questionCard"] > div[class*="title"]')
          .should('have.css', 'font-size', '25px')
          .should('have.css', 'font-weight', '700');
      });
    });

    it('Each should have the right text', () => {
      mount(<ApplicationsPage {...DEFAULT_PROPS}/>);
      DEFAULT_PROPS.questions.forEach(question => {
        cy.get('div[class*="question"]')
          .contains(question.text);
        cy.get('div[class*="question"]')
          .should('have.css', 'font-size', '18px')
          .should('have.css', 'font-weight', '700');
      });
    });
  });
});