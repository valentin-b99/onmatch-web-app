import Base from 'components/layouts/Base/Base';
import ApplicationsPage from 'components/pages/applications/applications';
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
        />
        <div style={{ marginTop: 20 }} />
        <OfferCard
          logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
          status="current"
          time="il y a 1 heure"
          title="Développeur web fullstack"
          route="/doc/components/Avatar/"
        />
        <div style={{ marginTop: 20 }} />
        <OfferCard
          logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
          status="expired"
          time="il y a 22 jours"
          title="Développeur web fullstack"
          route="/doc/components/Avatar/"
        />
      </>
    }
    topbarContent={<h3>Applications</h3>}
    title="Applications"
  >
    <ApplicationsPage 
      companyName="AVISTO"
      city="Aix-en-Provence"
      avatar="https://www.avisto.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg"
      title="Développeur web full Stack"
      description="
          Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, 
        espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.
          Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, 
        espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.
          Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, 
        espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature."
      details={[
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
      ]}
      skills={[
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
      ]}
    />
    <div style={{ margin: '50px 0' }}/>
    <ApplicationsPage 
      isRecruiter
      companyName="ORGANILOG"
      city="Saint Nazaire"
      avatar="https://fr.organilog.com/wp-content/uploads/2014/04/Organilog-logo-white-1500px.png"
      title="Agent télécommunication"
      description="
      La solution de gestion d'interventions Organilog est une application professionnelle 
      disponible sur web et mobile. 
      Organilog révolutionne l'approche métier des travailleurs itinérants. 
      Fort d'un concept moderne, avec une approche d'évolution constante, 
      nous recherchons un·e Développeur·euse PHP, pour favoriser l'évolution de notre plateforme.
      Poste à pourvoir soit en télétravail, soit dans nos bureaux près de Saint Nazaire."
      details={[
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
      ]}
      skills={[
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
      ]}
      questions={[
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
      ]}
      status="current"
    />
    <div style={{ margin: '50px 0' }}/>
    <ApplicationsPage 
      isRecruiter
      companyName="SELLTIM"
      city="Lanester"
      avatar="https://imgur.com/a/Q7W3IjQ"
      title="Développeur web"
      description="
      Sous la responsabilité du responsable web, 
      vous êtes en charge de développer des sites internet, 
      sites vitrine, sites e-commerce ou click and collect.
      Nous développons des sites notamment sous Wordpress, Woo commerce, Prestashop, Shopify."
      details={[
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
      ]}
      skills={[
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
      ]}
      status="expired"
    />
  </Base>
);

export default Messages;