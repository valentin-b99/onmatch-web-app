import { useState } from 'react';
import OffersPage from 'components/pages/recruiter/offers/offers';
import Base from 'components/layouts/Base/Base';
import OfferCard from 'components/offerCard/offerCard';

const Offers = () => (
  <Base
    sidebarContent={
      <>
        <OfferCard
          logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
          status="new"
          time="il y a 48 minutes"
          title="Développeur web fullstack"
          route="/doc/components/Avatar/"
          backgroundHover="greyExtraLight"
        />
        <div style={{ marginTop: 20 }} />
        <OfferCard
          logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
          status="current"
          time="il y a 1 heure"
          title="Développeur web fullstack"
          route="/doc/components/Avatar/"
          backgroundHover="greyExtraLight"
        />
        <div style={{ marginTop: 20 }} />
        <OfferCard
          logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
          status="expired"
          time="il y a 22 jours"
          title="Développeur web fullstack"
          route="/doc/components/Avatar/"
          backgroundHover="greyExtraLight"
        />
      </>
    }
    topbarContent={<h3>Home</h3>}
    title="Home"
  >
    <OffersPage 
      username="organilog"
      name="ORGANILOG"
      localisation="Saint Nazaire"
      distance="35"
      // eslint-disable-next-line max-len
      avatar="https://fr.organilog.com/wp-content/uploads/2014/04/Organilog-logo-white-1500px.png"
      avatarBorder
      offerTitle="Agent télécommunication"
      // eslint-disable-next-line max-len
      offerDesc="Dans un contexte favorisant la montée en compétences, vous serez en lien avec des expets techniques, agin de paticiper aux différents cycles de développement de l’application, en suivant les principes de l’agilité."
      offerLink="https://www.e-epitech.com/Offre/Details/92008"
      offers={[
        ['Type de Contrat', 
          [
            { value: 'cdd', label: 'CDD' },
            { value: 'cdi', label: 'CDI' },
            { value: 'stage', label: 'Stage' },
          ],
        ],
        ['Prise de poste', 
          [{ value: 'immédiate', label: 'Immédiate' }],
        ],
        ['Formation', 
          [{ value: 'bac+3', label: 'BAC+3' }],
        ],
        ['Expérience', 
          [{ value: 'dev-4y', label: 'Développement: 4ans' }],
        ], 
        ['Salaire (en euros)',
          [
            { value: '25K/30K-annuel', label: '25K/30K-annuel' },
            { value: '42K-annuel', label: '42K-annuel' },
            { value: '420K-annuel', label: '420K-annuel' },
          ],
        ],
      ]}
      skillsText="Compétence requises :"
      skills={[
        // eslint-disable-next-line max-len
        ['https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 'React'],
        ['https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 'PHP'],
        ['https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 'MySQL'],
        // eslint-disable-next-line max-len
        ['https://img-0.journaldunet.com/olzEk1ndaD9iZihDcM3bLC8i2WM=/1500x/smart/b4f92d7c8461431d9e966a245a222145/ccmcms-jdn/11552839.jpg', 'Git', '(bitbucket)'],
      ]}
    />
  </Base>
);

export default Offers;

/*
offerContract={
          ['Type de Contrat', 
            [
              { value: 'cdd', label: 'CDD' },
              { value: 'cdi', label: 'CDI' },
              { value: 'stage', label: 'Stage' },
            ],
            false,
          ]
        }
        offerAppointment={['Prise de poste', [{ value: 'immédiate', label: 'Immédiate' }], false]}
        offerFormation={['Formation', [{ value: 'bac+3', label: 'BAC+3' }], false]}
        offerExperience={'Expérience',  [{ value: 'dev-4y', label: 'Développement: 4ans' }], false]} 
        offerSalary={['Salaire (en euros)', 
            [
              { value: '25K/30K-annuel', label: '25K/30K-annuel' },
              { value: '42K-annuel', label: '42K-annuel' },
              { value: '420K-annuel', label: '420K-annuel' },
            ],
            false
          ]
        } 
        */