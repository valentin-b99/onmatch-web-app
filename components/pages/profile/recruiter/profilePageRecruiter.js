import { useEffect, useState } from 'react';

import useTranslation from 'next-translate/useTranslation';
import moment from 'moment';
import localization from 'moment/locale/fr';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import Tabbar from 'components/tabbar/tabbar';
import OfferCard from 'components/offerCard/offerCard';
import MessageCard from 'components/messageCard/messageCard';

import css from './profilePageRecruiter.module.scss';

import { strapi } from 'redux/DataFetcher';
import { getFileUrl } from 'utils/getFiles';


const ProfilePageRecruiter = () => {
  const { t } = useTranslation('messages');

  const [currentTab, setCurrentTab] = useState('announcements');
  const [jobOffers, setJobOffers] = useState([]);
  const [messageRooms, setMessageRooms] = useState([]);

  const currentUser = strapi?.user;

  const getDate = date => {
    moment.updateLocale('fr', localization);

    const momentDate = moment.isMoment(date) && date.isValid() ? date : moment(date);

    if (!moment.isMoment(momentDate) || !momentDate.isValid()) {
      return date;
    }

    return momentDate.fromNow();
  };

  useEffect(async () => {
    const rooms = await strapi.find('messages/rooms');
    const listJobOffers = await strapi.find('recruiters/job-offers');

    setJobOffers(listJobOffers);
    setMessageRooms(rooms);
  },[]);

  return (
    <div>
      <Card
        shadow="lighter"
        background="white"
        padding="28-28"
        className={css.headerCard}
      >
        <Avatar
          src={currentUser?.userInformation?.avatar?.url}
          name={`${currentUser?.userInformation.firstName} ${currentUser?.userInformation.lastName}`}
          size="large"
          handleEdit
        />
        <div className={css.userTitle}>
          <h1>{`${currentUser?.userInformation.firstName} ${currentUser?.userInformation.lastName}`}</h1>
          <h2>{currentUser?.userInformation.title}</h2>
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
                Mes Offres d&apos;emplois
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
            {jobOffers.map(jobOffer => {
              const time = getDate(jobOffer.createdAt);

              return (
                <div key={jobOffer.id} className={css.cardWrapper}>
                  <OfferCard
                    logo={jobOffer.company?.logo?.url}
                    status="new"
                    time={time}
                    title={jobOffer.title}
                    route="/"
                    backgroundHover="GreyExtraLightHoverDarken"
                  />
                </div>
              );
            })}
          </>
        )}
        {currentTab === 'messages' && (
          <>
            {messageRooms.map(messageRoom => {
              const lastMessage = messageRoom.messages.length
                && messageRoom.messages[messageRoom.messages.length - 1];
              const recipient = messageRoom.users.find(u => u.id !== currentUser.id);
              const lastMessageDate = getDate(lastMessage.createdAt || messageRoom.createdAt);

              return (
                <div key={messageRoom.id} className={css.cardWrapper}>
                  <MessageCard
                    key={messageRoom.id}
                    avatar={getFileUrl(recipient?.userInformation?.avatar, 'avatar')}
                    name={`${recipient.userInformation.firstName} ${recipient.userInformation.lastName}`}
                    message={lastMessage.content}
                    time={lastMessageDate}
                    status={recipient.userConnectionStatus.status}
                    link={`/messages/${messageRoom.id}`}
                  />
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
};

export default ProfilePageRecruiter;
