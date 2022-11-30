import { useState, useEffect } from 'react';
import useTranslation from 'next-translate/useTranslation';

import { getFileUrl } from 'utils/getFiles';
import { strapi } from 'redux/DataFetcher';

import LayoutBase from 'components/layouts/Base/Base';
import MessageCard from 'components/messageCard/messageCard';

const Messages = () => {
  const { t } = useTranslation('messages');
  const currentUser = strapi?.user;
  const [messageRooms, setMessageRooms] = useState([]);

  useEffect(async () => {
    const Rooms = await strapi.find('messages/rooms');
    setMessageRooms(Rooms);
  }, []);


  const getDate = date => {
    const dateNow = new Date();
    const dateMessage = new Date(date);
    const diff = dateNow - dateMessage;
    const diffInHours = diff / 1000 / 60 / 60;
    const diffInDays = diffInHours / 24;
    if (diffInHours < 24) {
      if (diffInHours < 1) {
        // if it's less than an minute
        if (diffInHours * 60 < 1) {
          return t('dateNow');
        }
        return t('dateMinute', { time: Math.floor(diffInHours * 60) });
      }
      return t('dateHour', { time: Math.floor(diffInHours) });
    }
    return t('dateDay', { time: Math.floor(diffInDays) });
  };

  return (
    <LayoutBase
      sidebarContent={t('sidebarContent')}
      topbarContent={<h3>{t('topbarContent')}</h3>}
      title={t('sidebarTitle')}
    >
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
    </LayoutBase>
  );
};

export default Messages;
