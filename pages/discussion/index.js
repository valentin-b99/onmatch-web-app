import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

import { strapi } from 'redux/DataFetcher';
import { socket } from 'utils/socket';
import { getFileUrl } from 'utils/getFiles';

import LayoutBase from 'components/layouts/Base/Base';
import Button from 'components/button/button';
import Input from 'components/input/input';
import Avatar from 'components/avatar/avatar';
import MessageBubble from 'components/messageBubble/messageBubble';

import css from './discussion.module.scss';

const Discussion = () => {
  const currentUser = strapi?.user;
  const router = useRouter();
  const [messages, setMessages] = useState([]);
  const [recipient, setRecipient] = useState(null);
  const [text, setText] = useState('');


  const messageRoomId = router.query.id;


  const sendMessage = async () => {
    if (text.length < 1) {
      return;
    }
    socket.emit('messages:send', {
      userId: currentUser.id,
      message: text,
      roomId: messageRoomId,
    });
    setText('');
  };

  const handleSocketUpdateMessages = message => {
    const newMessage = {
      id: message.id,
      msg: message.message,
      userId: message.user,
      updatedAt: message.updatedAt,
    };
    // eslint-disable-next-line no-shadow
    setMessages(messages => [...messages, newMessage]);
  };

  const handleSocketUpdateUserStatus = newUserConnectionInfo => {
    if (newUserConnectionInfo.userId === recipient.id) {
      // eslint-disable-next-line no-shadow
      setRecipient(recipient => ({
        ...recipient,
        userConnectionStatus: newUserConnectionInfo.userConnectionStatus,
      }));
    }
  };

  useEffect(async () => {
    const url = 'messages/rooms';
    const user = strapi?.user;
    await strapi.findOne(url, messageRoomId).then(res => {
      if (!res.users.find(u => u.id === user.id)) {
        router.push('/messages', '/messages');
      }
      setRecipient(res.users.find(u => u.id !== user.id));
      setMessages(res.messages.map(message => ({
        id: message.id,
        msg: message.content,
        userId: message.user.id,
        updatedAt: message.updatedAt,
      })));
    }).catch(() => {
      router.push('/messages');
    });
    socket.emit('messages:join', {
      roomId: messageRoomId,
    });
    socket.on('messages:new', handleSocketUpdateMessages);
    return () => socket.off('messages:new', handleSocketUpdateMessages);
  }, []);

  useEffect(() => {
    socket.on('user:status:updated', handleSocketUpdateUserStatus);

    return () => socket.off('user:status:updated', handleSocketUpdateUserStatus);
  }, [recipient]);

  return (
    <LayoutBase
      sidebarContent="Discussion page sidebar content"
      topbarContent={<div className={css.header}>
        <div className={css.headerLeft}>
          <Avatar
            src={getFileUrl(recipient?.userInformation?.avatar, 'avatar')}
            status={recipient?.userConnectionStatus.status}
            size="small"
          />
          <div className={css.headerLeftText}>
            <h3>
              {recipient?.userInformation?.firstName} 
              {' '}
              {recipient?.userInformation?.lastName}
            </h3>
          </div>
        </div>
      </div>}
      title="Discussion"
    >
      <div className={css.container}>
        <div className={css.messages}>
          {messages.map(message => {
            const isMessageFromCurrentUser = message.userId === currentUser.id;
            const avatar = isMessageFromCurrentUser 
              ? currentUser?.userInformation?.avatar 
              : recipient?.userInformation?.avatar;

            return (
              <div key={message.id}>
                <MessageBubble
                  avatar={getFileUrl(avatar)}
                  status={recipient?.userConnectionStatus.status}
                  me={isMessageFromCurrentUser}
                  message={message.msg}
                />
              </div>
            );
          })}
        </div>
        <div className={css.footer}>
          <div className={css.footer_input}>
            <Input label="Nouveau message" onChange={e => setText(e.target.value)} value={text} />
          </div>
          <div className={css.footer_button}>
            <Button primary onClick={sendMessage}>
              Envoyer
            </Button>
          </div>
        </div>
      </div>

    </LayoutBase>
  );
};

export default Discussion;
