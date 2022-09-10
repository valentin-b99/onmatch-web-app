import { useState } from 'react';

import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import Tabbar from 'components/tabbar/tabbar';
import OfferCard from 'components/offerCard/offerCard';
import MessageCard from 'components/messageCard/messageCard';

import css from './profilePageRecruiter.module.scss';

const handleEdit = file => {
  const avatar = document.querySelector('img');
  const reader = new FileReader;
  
  if (file) {
    reader.readAsDataURL(file);
  }
  reader.onloadend = () => {
    avatar.src = reader.result;
  };
};

const ProfilePageRecruiter = () => {
  const [currentTab, setCurrentTab] = useState('announcements');

  return (
    <div>
      <Card
        shadow="lighter"
        background="greyExtraLight"
        padding="28-28"
        className={css.headerCard}
      >
        <Avatar
          src="https://i.imgur.com/fttbGKi.png"
          name="Emilie Rose"
          size="large"
          handleEdit={handleEdit}
        />
        <div className={css.userTitle}>
          <h1>Emilie Rose</h1>
          <h2>Recruteuse chez Thales</h2>
        </div>
      </Card>

      <Tabbar
        tabs={[
          {
            key: 'announcements',
            title: (
              <div>
                <i className="omi-file" />
                &nbsp;
                Mes candidatures
              </div>
            ),
          },
          {
            key: 'messages',
            title: (
              <div>
                <i className="omi-bubble" />
                &nbsp;
                Mes messages
              </div>
            ),
          },
        ]}
        onClick={setCurrentTab}
      />
      <div className={css.tabbarContent}>
        {currentTab === 'announcements' && (
          <>
            <div className={css.cardWrapper}>
              <OfferCard
                logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
                status="new"
                time="il y a 48 minutes"
                title="Développeur web fullstack"
                route="/"
                backgroundHover="GreyExtraLightHoverDarken"
              />
            </div>
            <div className={css.cardWrapper}>
              <OfferCard
                logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
                status="current"
                time="il y a 1 heure"
                title="Développeur web fullstack"
                route="/"
                backgroundHover="GreyExtraLightHoverDarken"
              />
            </div>
            <div className={css.cardWrapper}>
              <OfferCard
                logo="https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg"
                status="expired"
                time="il y a 22 jours"
                title="Développeur web fullstack"
                route="/"
                backgroundHover="GreyExtraLightHoverDarken"
              />
            </div>
          </>
        )}
        {currentTab === 'messages' && (
          <>
            <div className={css.cardWrapper}>
              <MessageCard
                avatar="https://i.imgur.com/fttbGKi.png"
                name="Julien Leclerc"
                message="Bonjour, merci beaucoup je suis très intéressé par..."
                time="Il y a 1 heure"
                status="connected"
                link="/"
              />
            </div>
            <div className={css.cardWrapper}>
              <MessageCard
                avatar="https://i.imgur.com/fttbGKi.png"
                name="Camille Lafond"
                message="Bonjour, merci beaucoup je suis très intéressé par..."
                time="Il y a 5 heure"
                status="connected"
                link="/"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfilePageRecruiter;
