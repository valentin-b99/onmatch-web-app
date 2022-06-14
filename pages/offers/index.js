import OffersPage from 'components/pages/offers/offers';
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
    topbarContent={<h3>Offers</h3>}
    title="Offers"
  >
    <OffersPage 
      companyName="ORGANILOG"
      city="Saint Nazaire"
      avatar="https://fr.organilog.com/wp-content/uploads/2014/04/Organilog-logo-white-1500px.png"
      title="Agent télécommunication"
      description="Dans un contexte favorisant la montée en compétences, 
                vous serez en lien avec des expets techniques, 
                agin de paticiper aux différents cycles de développement de l’application, 
                en suivant les principes de l’agilité."
      details={[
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
      ]}
      skills={[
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
      ]}
    />
  </Base>
    
);

export default Offers;