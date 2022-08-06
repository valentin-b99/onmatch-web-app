import React from 'react';
import { mount } from '@cypress/react';

import SidebarContent from 'components/pages/offers/sidebarContent';
import Sidebar from 'components/layouts/Base/components/Sidebar/Sidebar';

import Style from 'styles/_variables.module.scss';
import { hexToRgb } from 'utils/formatTools';

const MOCKED_USER = {
  firstName: 'Julien',
  profilePicture: 'https://i.imgur.com/hjz36bu.png',
  type: 'recruiter',
  messagesCount: 2,
};

const DEFAULT_PROPS = [
  {
    id: 1,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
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
        select: 'Séléction ',
        text: 'Type de Contrat', 
        content: [
          { value: 'cdd', label: 'CDD' },
          { value: 'cdi', label: 'CDI' },
          { value: 'stage', label: 'Stage' },
        ],
      },
      {
        id: 2,
        select: 'Séléction',
        text: 'Prise de poste', 
        content: [{ value: 'immédiate', label: 'Immédiate' }],
      },
      {
        id: 3,
        select: 'Séléction',
        text: 'Formation', 
        content: [{ value: 'bac+3', label: 'BAC+3' }],
      },
      {
        id: 4,
        select: 'Séléction',
        text: 'Expérience',  
        content: [{ value: 'dev-4y', label: 'Développement: 4ans' }],
      }, 
      {
        id: 5,
        select: 'Séléction',
        text: 'Salaire (en euros)', 
        content:
          [
            { value: '25K/30K-annuel', label: '25K/30K-annuel' },
            { value: '42K-annuel', label: '42K-annuel' },
            { value: '420K-annuel', label: '420K-annuel' },
          ],
      },
    ],
    skills: [
      { 
        id: '1',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 
        title: 'React',
      },
      { 
        id: '2',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 
        title: 'PHP' },
      { 
        id: '3',
        icon: 'https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 
        title: 'MySQL',
      },
      { 
        id: '4',
        icon: 'https://imgur.com/a/Nlid85z', 
        title: 'Git', 
        subtitle: '(bitbucket)', 
      },
    ],
  },
  {
    id: 2,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
    status: 'current',
    time: 'il y a 1 heure',
    title: 'Agent télécommunication',
    route: '#/2',
    companyName: 'ORGANILOG',
    city: 'Saint Nazaire',
    description: 
      'La solution de gestion d\'interventions Organilog est une application professionnelle'
      + 'disponible sur web et mobile.' 
      + 'Organilog révolutionne l\'approche métier des travailleurs itinérants.'
      + 'Fort d\'un concept moderne, avec une approche d\'évolution constante,' 
      + 'nous recherchons un·e Développeur·euse PHP, pour favoriser l\'évolution de notre plateforme.'
      + 'Poste à pourvoir soit en télétravail, soit dans nos bureaux près de Saint Nazaire.',
    details: [
      {
        id: 1,
        text: 'Type de Contrat',
        label: 'CDD',
      },
      {
        id: 2,
        text: 'Prise de poste',
        label: 'mars/avril 2022',
      },
      {
        id: 3,
        text: 'Horaire',
        label: 'Lundi-Vendredi - 9h-18h',
      },
      {
        id: 4,
        text: 'Formation',
        label: 'Diplôme Développement Web BAC+3',
      },
      {
        id: 5,
        text: 'Expérience',
        label: 'Développement Web : 6 mois',
      },
      {
        id: '6',
        text: 'Salaire (en euros)',
        label: '32K/38K annuel',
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
        icon: 'https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 
        title: 'MySQL', 
      },
      {
        id: 4,
        icon: 'https://cdn.shopify.com/assets/images/logos/shopify-bag.png', 
        title: 'Shopify', 
      },
      ['additionnal skills for example'],
      [''],
      [''],
      [''],
      [''],
      [''],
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
      {
        id: 3,
        text: 'Présentez vos expériences professionelles.',
      },
      {
        id: 4,
        text: 'Présentez vos vision de notre companie.',
      },
      {
        id: 5,
        text: 'Quels sont vos compétences en Javascript ?',
      },
      {
        id: 6,
        text: 'Qui êtes-vous ?',
      },
    ],
  },
  {
    id: 3,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg',
    status: 'expired',
    time: 'il y a 22 jours',
    title: 'Développeur web',
    route: '#/3',
    companyName: 'SELLTIM',
    city: 'Lanester',
    avatar: 'https://imgur.com/a/Q7W3IjQ',
    description:
      'Sous la responsabilité du responsable web' 
      + 'vous êtes en charge de développer des sites internet,'
      + 'sites vitrine, sites e-commerce ou click and collect.'
      + 'Nous développons des sites notamment sous Wordpress, Woo commerce, Prestashop, Shopify.',
    details: [
      {
        id: 1,
        text: 'Type de Contrat',
        label: 'CDD',
      },
      {
        id: 2,
        text: 'Prise de poste',
        label: 'mars/avril 2022',
      },
      {
        id: 3,
        text: 'Durée contrat',
        label: '4 mois',
      },
      {
        id: 4,
        text: 'Formation',
        label: 'Diplôme Développement Web BAC+3',
      },
      {
        id: 5,
        text: 'Expérience',
        label: 'Développement Web: 1 an',
      },
      {
        id: 6,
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
        icon: 'https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 
        title: 'MySQL', 
      },
      {
        id: 4,
        icon: 'https://cdn.shopify.com/assets/images/logos/shopify-bag.png', 
        title: 'Shopify', 
      },
    ],
  },
];

describe('Test the sidebar of Offers page', () => {
  
});

describe('Test sidebar content', () => { 
  
  describe('Test sidebar profile', () => { 
    it('Should have an avatar', () => {
      mount(<Sidebar user={MOCKED_USER} backToPrevious={null}/>);
      cy.get('a[href*="/profile"] > img')
        .should('have.attr', 'alt', 'user')
        .should('have.attr', 'src', MOCKED_USER.profilePicture);
    });

    it('Should say hello to user using it firstname', () => {
      mount(<Sidebar user={MOCKED_USER} backToPrevious={null}/>);
      cy.get('h3 > a[href*="/profile"]')
        .contains(`Bonjour ${MOCKED_USER.firstName}`);
      cy.get('h3 > a[href*="/profile"]')
        .should('have.css', 'font-weight', '600')
        .should('have.css', 'font-size', '26px');
    });
  });

  describe('Test sidebar content', () => {
    it('Should have offercards as content', () => {
      mount(<SidebarContent offers={DEFAULT_PROPS}/>);
      DEFAULT_PROPS.forEach(() => {
        cy.get('div[class*="_offerCard_"]');
      });
    });

    it('Should have a logo and "logo" and alternative text', () => {
      mount(<SidebarContent offers={DEFAULT_PROPS}/>);
      DEFAULT_PROPS.forEach(offer => {
        cy.get('img')
          .should('have.attr', 'src', offer.logo)
          .should('have.attr', 'alt', 'logo');
        cy.get('img').invoke('outerWidth').should('be.greaterThan', 133);
        cy.get('img').invoke('outerWidth').should('be.lessThan', 135);
      });
    });

    it('Should have a "new" status displaying a green "Nouvelle offre"', () => {
      mount(<SidebarContent offers={DEFAULT_PROPS}/>);
      DEFAULT_PROPS.forEach(() => {
        cy.get('div[class*="_statusNew_"').should('have.css', 'color', hexToRgb(Style.colorGreen));
        cy.get('div[class*="_statusNew_"').contains('Nouvelle offre');
      });
    });

    it('Should have a "current" status displaying a orange "Offre en cours"', () => {
      mount(<SidebarContent offers={DEFAULT_PROPS}/>);
      DEFAULT_PROPS.forEach(() => {
        cy.get('div[class*="_statusCurrent_"').should('have.css', 'color', hexToRgb(Style.colorOrange));
        cy.get('div[class*="_statusCurrent_"').contains('Offre en cours');
      });
    });

    it('Should have a last status displaying a red "Offre expirée"', () => {
      mount(<SidebarContent offers={DEFAULT_PROPS}/>);
      DEFAULT_PROPS.forEach(() => {
        cy.get('div[class*="_statusExpired_"').should('have.css', 'color', hexToRgb(Style.colorRed));
        cy.get('div[class*="_statusExpired_"').contains('Offre expirée');
      });
    });

    it('Should have a time stamp', () => {
      mount(<SidebarContent offers={DEFAULT_PROPS}/>);
      DEFAULT_PROPS.forEach(offer => {
        cy.get('div[class*="_offerCardTime_"]')
          .contains(offer.time)
          .should('have.css', 'color', hexToRgb(Style.colorDarkGrey));
      });
    });

    it('Should have a time stamp', () => {
      mount(<SidebarContent offers={DEFAULT_PROPS}/>);
      DEFAULT_PROPS.forEach(offer => {
        cy.get('div[class*="_offerCardTitle_"]')
          .contains(offer.title)
          .should('have.css', 'color', hexToRgb(Style.colorDarkGrey));
      });
    });
  });
});