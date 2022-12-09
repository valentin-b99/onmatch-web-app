import { useState, useEffect } from 'react';
import useTranslation from 'next-translate/useTranslation';

import moment from 'moment';
import localization from 'moment/locale/fr';
import { getFileUrl } from 'utils/getFiles';
import { strapi } from 'redux/DataFetcher';

import LayoutBase from 'components/layouts/Base/Base';
import MessageCard from 'components/messageCard/messageCard';

import css from './messages.module.scss';

const Messages = () => {
  const { t } = useTranslation('messages');
  const currentUser = strapi?.user;
  const [messageRooms, setMessageRooms] = useState([]);

  useEffect(async () => {
    const Rooms = await strapi.find('messages/rooms');
    setMessageRooms(Rooms);
  }, []);


  const getDate = date => {
    moment.updateLocale('fr', localization);

    const momentDate = moment.isMoment(date) && date.isValid() ? date : moment(date);

    if (!moment.isMoment(momentDate) || !momentDate.isValid()) {
      return date;
    }

    return momentDate.fromNow();
  };

  return (
    <LayoutBase
      sidebarContent={t('sidebarContent')}
      topbarContent={<h3>{t('topbarContent')}</h3>}
      title={t('sidebarTitle')}
    >
      <div className={css.gridRow}>
        {messageRooms.map(messageRoom => {
          const lastMessage = messageRoom.messages.length
            && messageRoom.messages[messageRoom.messages.length - 1];
          const recipient = messageRoom.users.find(u => u.id !== currentUser?.id);
          const lastMessageDate = getDate(lastMessage.createdAt || messageRoom.createdAt);

          return (
            <MessageCard
              key={messageRoom.id}
              avatar={getFileUrl(recipient?.userInformation?.avatar, 'avatar')}
              name={`${recipient.userInformation.firstName} ${recipient.userInformation.lastName}`}
              message={lastMessage.content}
              time={lastMessageDate}
              status={recipient.userConnectionStatus.status}
              link={`/messages/${messageRoom.id}`}
            />
          );
        })}
      </div>
    </LayoutBase>
  );
};

export default Messages;
