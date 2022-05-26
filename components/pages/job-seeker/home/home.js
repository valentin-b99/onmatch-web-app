import css from './home.module.scss';

import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

const Home = () => (
  <>
    <div className={css.card}>
      <div className={css.center}>
        <div style={{ margin: '50px 0' }}>
          <MainCard
            username="avisto"
            name="AVISTO"
            localisation="Aix-en-Provence"
            avatar="https://media.glassdoor.com/sql/692443/avisto-squarelogo-1552570217890.png"
            avatarBorder
            offerTitle="Développeur web full Stack"
            offerDesc="Vente en ligne de forfaits de ski, PIM, 
                      sites dynamiques multilingues, bases documentaires, 
                      espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature."
            offerLink="https://www.e-epitech.com/Offre/Details/92008"
            offers={[
              {
                id: '1',
                text: 'Type de Contrat',
                label: 'CDD',
              },
              {
                id: '2',
                text: 'Prise de poste',
                label: 'Immédiate',
              },
              {
                id: '3',
                text: 'Formation',
                label: 'BAC+4',
              },
              {
                id: '4',
                text: 'Expérience',
                label: 'Développement Web: 1 an',
              },
              {
                id: '5',
                text: 'Salaire (en euros)',
                label: '25K/30K annuel',
              },
            ]}
            skillsText="Compétence requises"
            skills={[
              {
                id: '1',
                icon: 'https://logos-download.com/wp-content/uploads/2016/09/React_logo_logotype_emblem.png',
                title: 'React',
              },
              {
                id: '2',
                icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
                title: 'PHP',
              },
              {
                id: '3',
                icon: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
                title: 'Node',
              },
              {
                id: '4',
                icon: 'https://i.imgur.com/6hLcxfc.png',
                title: 'Anglais',
                subtitle: 'Courant',
              },
            ]}
            buttonText="En savoir plus"
            buttonRoute="https://www.e-epitech.com/Offre/Details/92008"
          />
        </div>
      </div>
      <div className={css.buttons}>
        <Button background="red" icon="thumb-up" className={css.thumbDown} />
        <Button size="small" background="white" color="blueLight" shadow="lighter" small icon="star" />
        <Button background="green" icon="thumb-up" />
      </div>
    </div>
  </>
);

export default Home;
