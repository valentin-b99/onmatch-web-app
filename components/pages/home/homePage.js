import { useSprings, animated, to as interpolate } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import { useState, useEffect } from 'react';
import MainCard from 'components/mainCard/mainCard';
import Button from 'components/button/button';
import { socket } from 'utils/socket';
import css from './homePage.module.scss';

import { strapi } from 'redux/DataFetcher';
import { prop } from 'ramda';


const DEFAULT_VALUES = {
  x: 0,
  y: 0,
  rotate: 0,
  opacity: 1,
};

const HomePage = ({ isRecruiter, cards }) => {
  const [currentCards, setCurrentCards] = useState(cards.reverse());
  const [props, api] = useSprings(cards.length, () => DEFAULT_VALUES);

  useEffect(() => {
    if(cards){
      setCurrentCards(cards.reverse());
    }
  }, []);
  
  const removeTopCard = () => {
    setTimeout(() => {
      cards.slice(0, -1);
      // setCurrentCards(prevState => prevState.slice(0, -1));
       api.set(DEFAULT_VALUES);
    }, 250);
  };

  const handleSubmitLike = async direction => {
    const isDislike = direction < 0;
    const card = cards[cards.length - 1]
    if (isDislike) {
      if(isRecruiter){
        await strapi.request("PATCH","recruiters/job-offers/applications/"+card.id, {data: {
          status: "refused",
        }})
      }
    } else {
      if(isRecruiter){
        await strapi.request("PATCH","recruiters/job-offers/applications/"+card.id, {data: {
          status: "accepted",
        }})
      }
    }

    removeTopCard();
  };

  const handleSubmitSuperlike = () => {
    // TODO send superlike to api

    removeTopCard();
  };

  const bind = useDrag(({ args: [index], down, movement: [mx, my] }) => {
    if (index !== cards.length - 1) return;

    const isActionActiveX = Math.abs(mx) > 150;
    const isActionActiveY = Math.abs(my) > 300;

    if (!down) {
      if (isActionActiveY === true && my < 0) {
        api.start(() => ({
          x: mx,
          y: my * 2,
          rotate: 0,
          opacity: 0,
          config: { friction: 50, tension: 500 },
        }));

        handleSubmitSuperlike();
        return;
      }
      if (isActionActiveY !== true && isActionActiveX !== false) {
        api.start((i, controller) => ({
          x: mx * 3,
          y: my,
          rotate: (controller?.springs?.rotate?.animation?.fromValues?.[0] ?? 0) * 1.75 ,
          opacity: 0,
          config: { friction: 50, tension: 500 },
        }));

        handleSubmitLike(mx);
        return;
      }
    }

    api.start(() => ({
      x: down ? mx : 0,
      y: down ? my : 0,
      rotate: down ? mx / 20 : 0,
      opacity: 1,
      config: { friction: 50, tension: down ? 800 : 500 },
    }));
  });

  const handleLike = direction => () => {
    api.start(() => ({
      x: 150 * 3 * direction,
      y: 0,
      rotate: 15 * direction,
      opacity: 0,
      config: { friction: 50, tension: 500 },
    }));

    handleSubmitLike(direction);
  };

  const handleSuperlike = () => {
    api.start(() => ({
      x: 0,
      y: -300 * 2,
      rotate: 0,
      opacity: 0,
      config: { friction: 50, tension: 500 },
    }));

    handleSubmitSuperlike();
  };

  useEffect(async () => {
    const user = strapi?.user;
    if (user) {
      await socket.emit('set:user:id', user.id);
    }
  }, []);
  console.log(props);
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
              key={cards[i].id}
              {...bind(i)}
              className={css.animatedDiv}
              style={
                i === cards.length - 1
                  ? { x, y, transform: interpolate([rotate], deg => `rotateZ(${deg}deg)`), opacity }
                  : { x: 15, transform: 'scale(0.95)' }
              }
            >
              <MainCard
                isRecruiter={isRecruiter}
                {...cards[i]}
                {...(i === cards.length - 1 && {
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
        <Button background="white" color="red" icon="times" className={css.thumbDown} onClick={handleLike(-1)} />
        <Button
          size="small"
          background="white"
          color="blueLight"
          shadow="lighter"
          small
          icon="star"
          onClick={handleSuperlike}
        />
        <Button background="white" color="green" icon="thumb-up" onClick={handleLike(1)} />
      </div>
      <style dangerouslySetInnerHTML={{ __html: '.pageContainer, .pageContent { overflow: hidden; }' }} />
    </div>
  );
};

export default HomePage;
