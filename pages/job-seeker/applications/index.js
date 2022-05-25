import Base from 'components/layouts/Base/Base';
import ApplicationsPage from 'components/pages/job-seeker/applications/applications';
import OfferCard from 'components/offerCard/offerCard';

const Messages = () => (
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
    topbarContent={<h3>Applications</h3>}
    title="Applications"
  >
    <ApplicationsPage 
      username="avisto"
      name="AVISTO"
      localisation="Aix-en-Provence"
      distance="6"
      avatar="http://www.avisto.com/wp-content/uploads/2019/04/avisto-logo-color.svg"
      avatarBorder
      offerTitle="Développeur web full Stack"
      offerDesc="Dans un contexte favorisant la montée en compétences, 
                vous serez en lien avec des expets techniques, 
                agin de paticiper aux différents cycles de développement de l’application, 
                en suivant les principes de l’agilité."
      offerLink="https://www.e-epitech.com/Offre/Details/92008"
      offers={[
        {
          id: '1',
          title: 'Type de Contrat',
          label: 'CDD',
        },
        {
          id: '2',
          title: 'Prise de poste',
          label: 'mars/avril 2022',
        },
        {
          id: '3',
          title: 'Durée contrat',
          label: '4 mois',
        },
        {
          id: '4',
          title: 'Formation',
          label: 'BAC+4',
        },
        {
          id: '5',
          title: 'Expérience',
          label: 'Développement Web: 1 an',
        },
        {
          id: '6',
          title: 'Salaire (en euros)',
          label: '25K/30K annuel',
        },
      ]}
      skillsText="Compétence requises"
      skills={[
        {
          id: '1',
          img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 
          title: 'React', 
        },
        {
          id: '2',
          img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 
          title: 'PHP', 
        },
        {
          id: '3',
          img: 'https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 
          title: 'MySQL', 
        },
        {
          id: '4',
          img: 'https://cdn.shopify.com/assets/images/logos/shopify-bag.png', 
          title: 'Shopify', 
        },
      ]}
      status="New"
      questions={[
        {
          id: '1',
          text: 'Présentez vous brièvement.',
        },
      ]}
    />
    <div style={{ margin: '50px 0' }}/>
    <ApplicationsPage 
      username="organilog"
      name="ORGANILOG"
      localisation="Saint Nazaire"
      distance="35"
      avatar="https://fr.organilog.com/wp-content/uploads/2014/04/Organilog-logo-white-1500px.png"
      avatarBorder
      offerTitle="Agent télécommunication"
      offerDesc="La solution de gestion d'interventions Organilog est une application professionnelle 
                disponible sur web et mobile. 
                Organilog révolutionne l'approche métier des travailleurs itinérants. 
                Fort d'un concept moderne, avec une approche d'évolution constante, 
                nous recherchons un·e Développeur·euse PHP, pour favoriser l'évolution de notre plateforme.
                Poste à pourvoir soit en télétravail, soit dans nos bureaux près de Saint Nazaire."
      offerLink="https://www.e-epitech.com/Offre/Details/92008"
      offers={[
        {
          id: '1',
          title: 'Type de Contrat',
          label: 'CDD',
        },
        {
          id: '2',
          title: 'Prise de poste',
          label: 'mars/avril 2022',
        },
        {
          id: '3',
          title: 'Horaire',
          label: 'Lundi-Vendredi - 9h-18h',
        },
        {
          id: '4',
          title: 'Formation',
          label: 'Diplôme Développement Web BAC+3',
        },
        {
          id: '5',
          title: 'Expérience',
          label: 'Développement Web : 6 mois',
        },
        {
          id: '6',
          title: 'Salaire (en euros)',
          label: '32K/38K annuel',
        },
      ]}
      skillsText="Compétence requises"
      skills={[
        {
          id: '1',
          img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 
          title: 'React', 
        },
        {
          id: '2',
          img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 
          title: 'PHP', 
        },
        {
          id: '3',
          img: 'https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 
          title: 'MySQL', 
        },
        {
          id: '4',
          img: 'https://cdn.shopify.com/assets/images/logos/shopify-bag.png', 
          title: 'Shopify', 
        },
        ['additionnal skills for example'],
        [''],
      ]}
      status="Current"
      questions={[
        {
          id: '1',
          text: 'Présentez vous brièvement.',
        },
        {
          id: '2',
          text: 'Quesqui est petit et marron ?',
        },
        {
          id: '3',
          text: 'Combien de membre comporte OnMatch ?',
        },
        {}, {}, {},
      ]}
    />
    <div style={{ margin: '50px 0' }}/>
    <ApplicationsPage 
      username="selltim"
      name="SELLTIM"
      localisation="Lanester"
      distance="102"
      avatar="https://imgur.com/a/Q7W3IjQ"
      avatarBorder
      offerTitle="Développeur web"
      offerDesc="Sous la responsabilité du responsable web, 
                vous êtes en charge de développer des sites internet, 
                sites vitrine, sites e-commerce ou click and collect.
                Nous développons des sites notamment sous Wordpress, Woo commerce, Prestashop, Shopify."
      offerLink="https://www.e-epitech.com/Offre/Details/92008"
      offers={[
        {
          id: '1',
          title: 'Type de Contrat',
          label: 'CDD',
        },
        {
          id: '2',
          title: 'Prise de poste',
          label: 'mars/avril 2022',
        },
        {
          id: '3',
          title: 'Durée contrat',
          label: '4 mois',
        },
        {
          id: '4',
          title: 'Formation',
          label: 'Diplôme Développement Web BAC+3',
        },
        {
          id: '5',
          title: 'Expérience',
          label: 'Développement Web: 1 an',
        },
        {
          id: '6',
          title: 'Salaire (en euros)',
          label: '25K/30K annuel',
        },
      ]}
      skillsText="Compétence requises"
      skills={[
        {
          id: '1',
          img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png', 
          title: 'React', 
        },
        {
          id: '2',
          img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 
          title: 'PHP', 
        },
        {
          id: '3',
          img: 'https://community.jaguar-network.com/wp-content/uploads/2017/06/mysql-1.jpg', 
          title: 'MySQL', 
        },
        {
          id: '4',
          img: 'https://cdn.shopify.com/assets/images/logos/shopify-bag.png', 
          title: 'Shopify', 
        },
      ]}
      status="Expired"
      questions={[
        {
          id: '1',
          text: 'Présentez vous brièvement.',
        },
      ]}
    />
  </Base>
);

export default Messages;
