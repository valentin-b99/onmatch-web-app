/* eslint-disable no-console */
import css from './home.module.scss';
import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

const Home = () => (
  <>
    <div className={css.card}>
      <div className={css.center}>
        <MainCard
          username="andrew-jacobi"
          name="Andrew Jacobi"
          localisation="Marseille"
          avatar="https://i.imgur.com/fttbGKi.png"
          profession="Développeur Web"
          job="Développeur web full Stack"
          jobLink="https://fr.wikipedia.org/wiki/D%C3%A9veloppeur_full_stack"
          resume="https://imgur.com/a/pSOSfGl"
          skillsText="Les compétences de Andrew"
          skills={[
            ['https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png', 'PHP'],
            ['https://valentin-bonnet.net/assets/images/skills/development/node-js.png', 'Node'],
            ['https://i.imgur.com/6hLcxfc.png', 'Anglais', '(courant)'],
          ]}
          buttonText="Voir l'entretient vidéo avec Andrew"
          buttonRoute="https://imgur.com/a/pSOSfGl"
        />
      </div>
    </div>
    <div className={css.buttons}>
      <Button background="red" icon="thumb-up" className={css.thumbDown} />
      <Button size="small" background="white" color="blueLight" shadow="lighter" small icon="star" />
      <Button background="green" icon="thumb-up" />
    </div>
  </>
);

export default Home;
