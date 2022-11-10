import { useState, useEffect } from 'react';
import { getFileUrl } from 'utils/getFiles';
import { strapi } from 'redux/DataFetcher';
import LayoutBase from 'components/layouts/Base/Base';
import MessageCard from 'components/messageCard/messageCard';

const Messages = () => {
  const currentUser = strapi?.user;
  const [messageRooms, setMessageRooms] = useState([]);

  useEffect(async () => {
    const url = 'messages/rooms';
    const Rooms = await strapi.find(url);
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
        return `il y a ${Math.floor(diffInHours * 60)} minutes`;
      }
      return `il y a ${Math.floor(diffInHours)} heures`;
    }
    return `il y a ${Math.floor(diffInDays)} jours`;
  };

  return (
    <LayoutBase
      sidebarContent="Messages page sidebar content"
      topbarContent={<h3>Messages</h3>}
      title="Messages"
    >
      {messageRooms.map(messageRoom => {
        const lastMessage = messageRoom.messages.length
        && messageRoom.messages[messageRoom.messages.length - 1];
        const recipient = messageRoom.users.find(u => u.id !== currentUser.id);
        const lastMessageDate = getDate(lastMessage.createdAt || messageRoom.createdAt);

        return (
          <MessageCard
            key={messageRoom.id}
            avatar={getFileUrl(recipient?.userInformation?.avatar, 'avatar')}
            name={`${recipient.userInformation.firstName  } ${  recipient.userInformation.lastName}`}
            message={lastMessage.content}
            time={lastMessageDate}
            status={recipient.userConnectionStatus.status}
            link={`/discussion?id=${ messageRoom.id}`}
          />
        );
      })}
    </LayoutBase>
  );
};

export default Messages;
