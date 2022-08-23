import { useSprings, animated, to as interpolate } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';

import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';

import css from './homePage.module.scss';
import { useState } from 'react';

// TODO
const OFFERS = [
  {
    id: 1,
    companyName: 'AVISTO',
    city: 'Aix-en-Provence',
    avatar: 'https://www.avisto.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg',
    title: 'Développeur web full Stack',
    // eslint-disable-next-line max-len
    description: 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',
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
        icon: 'https://imgur.com/a/sqdkUV7',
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
    buttonRoute: '#',
  },
  {
    id: 2,
    companyName: 'THALES',
    city: 'Marignane',
    avatar: 'https://www.avisto.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg',
    title: 'Développeur Java',
    // eslint-disable-next-line max-len
    description: 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent,dans une ambiance apaisée et proche de la nature.',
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
        icon: 'https://imgur.com/a/sqdkUV7',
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
    buttonRoute: '#',
  },
];

const DEFAULT_VALUES = {
  x: 0,
  y: 0,
  rotate: 0,
  opacity: 1,
};

const HomePage = () => {
  const [currentCards, setCurrentCards] = useState([...OFFERS.reverse()]);
  const [props, api] = useSprings(currentCards.length, () => DEFAULT_VALUES);

  const removeTopCard = () => {
    setTimeout(() => {
      setCurrentCards(prevState => prevState.slice(0, -1));
      api.set(DEFAULT_VALUES);
    }, 250);
  };

  const handleSubmitLike = direction => {
    const isDislike = direction < 0;
    if (isDislike) {
      // TODO send dislike to api
    } else {
      // TODO send like to api
    }

    removeTopCard();
  };

  const handleSubmitSuperlike = () => {
    // TODO send superlike to api

    removeTopCard();
  };

  const bind = useDrag(({ args: [index], down, movement: [mx, my] }) => {
    if (index !== currentCards.length - 1) return;

    const isActionActiveX = Math.abs(mx) > 150;
    const isActionActiveY = Math.abs(my) > 300;

    if (!down) {
      if (isActionActiveY === true && my < 0) {
        api.start(() => {
          return {
            x: mx,
            y: my * 2,
            rotate: 0,
            opacity: 0,
            config: { friction: 50, tension: 500 },
          };
        });

        handleSubmitSuperlike();
        return;
      }
      if (isActionActiveY !== true && isActionActiveX !== false) {
        api.start((i, controller) => {
          return {
            x: mx * 3,
            y: my,
            rotate: controller.springs?.rotate?.animation?.fromValues?.[0] * 1.75 ?? 0,
            opacity: 0,
            config: { friction: 50, tension: 500 },
          };
        });

        handleSubmitLike(mx);
        return;
      }
    }

    api.start(() => {
      return {
        x: down ? mx : 0,
        y: down ? my : 0,
        rotate: down ? mx / 20 : 0,
        opacity: 1,
        config: { friction: 50, tension: down ? 800 : 500 },
      };
    });
  });

  const handleLike = direction => () => {
    api.start(() => {
      return {
        x: 150 * 3 * direction,
        y: 0,
        rotate: 15 * direction,
        opacity: 0,
        config: { friction: 50, tension: 500 },
      };
    });

    handleSubmitLike(direction);
  };

  const handleSuperlike = () => {
    api.start(() => {
      return {
        x: 0,
        y: -300 * 2,
        rotate: 0,
        opacity: 0,
        config: { friction: 50, tension: 500 },
      };
    });

    handleSubmitSuperlike();
  };

  return (
    <div className={css.card}>
      <div className={css.center}>
        <div className={css.animatedWrapper}>
          {props.slice(-3).map(({
            x,
            y,
            rotate,
            opacity,
          }, i) => (
            <animated.div
              key={currentCards[i].id}
              {...bind(i)}
              className={css.animatedDiv}
              style={
                i === currentCards.length - 1
                  ? { x, y, transform: interpolate([rotate], deg => `rotateZ(${deg}deg)`), opacity }
                  : { x: 15, transform: 'scale(0.95)' }
              }
            >
              <MainCard
                companyName={currentCards[i].companyName}
                city={currentCards[i].city}
                avatar={currentCards[i].avatar}
                title={currentCards[i].title}
                description={currentCards[i].description}
                details={currentCards[i].details}
                buttonRoute={currentCards[i].buttonRoute}
                skills={currentCards[i].skills}
                {...(i === currentCards.length - 1 && {
                  likeOpacity: x.to({
                    range: [80, 350],
                    output: [0, 0.7],
                  }),
                  dislikeOpacity: x.to({
                    range: [-350, -80],
                    output: [0.7, 0],
                  }),
                  superlikeOpacity: y.to({
                    range: [-400, -200],
                    output: [0.7, 0],
                  }),
                })}
              />
            </animated.div>
          ))}
        </div>
      </div>
      <div className={css.buttons}>
        <Button background="red" icon="thumb-up" className={css.thumbDown} onClick={handleLike(-1)} />
        <Button
          size="small"
          background="white"
          color="blueLight"
          shadow="lighter"
          small
          icon="star"
          onClick={handleSuperlike}
        />
        <Button background="green" icon="thumb-up" onClick={handleLike(1)} />
      </div>
      <style dangerouslySetInnerHTML={{ __html: '.pageContainer, .pageContent { overflow: hidden; }' }} />
    </div>
  );
};

export default HomePage;
