import { mount } from '@cypress/react';

import QuestionCard from 'components/questionCard/questionCard';
import Style from 'styles/_variables.module.scss';

const DEFAULT_PROPS = {
  id: '1',
};

const unbSpace = '\xa0';
const child = 'Présentez vous brièvement.';

describe('Test the default props of QuestionCard component', () => {
  it('Should have text as children', () => {
    mount(
      <QuestionCard {...DEFAULT_PROPS}>
        {child}
      </QuestionCard>
    );
    cy.get('div[class*="_question_"]').should('have.text', child);
  });
  
  it('Should have the id as question number', () => {
    mount(
      <QuestionCard {...DEFAULT_PROPS}/>
    );
    cy.get('div[class*="_title_"]').should('have.text', `Question${unbSpace}${DEFAULT_PROPS.id}:`);
  });

  it('Should have a "play" omi-icon', () => {
    mount(
      <QuestionCard {...DEFAULT_PROPS}/>
    );
    cy.get('i[class*="omi-play"]').should('exist');
  });   
});

describe('Test the default shape of QuestionCard component', () => {
  it('Should have a "28-20" padding', () => {
    mount(<QuestionCard {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_card_"]').should('have.css', 'padding', '28px 20px');
  });

  it('Should have "lighter" shadow', () => {
    mount(<QuestionCard {...DEFAULT_PROPS}/>);
    cy.get('div[class*="_card_"]').should('have.css', 'box-shadow', `${Style['colorBlack-025']} 0px 2px 5px 0px`);
  });
});