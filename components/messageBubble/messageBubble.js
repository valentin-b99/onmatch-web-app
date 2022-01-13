import Avatar from 'components/avatar/avatar';
import css from './messageBubble.module.scss';

const messageBubble = ({
  avatar,
  status,
  me,
  message,
}) => {
  const messageWithLineBreak = message.split('\n').join('<br />');

  return (
    <div className={`${me ? css.messageBubbleMe : css.messageBubbleOther}`}>
      <div className={css.messageBubbleMessageContent} dangerouslySetInnerHTML={{ __html: messageWithLineBreak }} />
      <div className={`${me ? css.messageBubbleAvatarMe : css.messageBubbleAvatarOther}`}>
        <Avatar src={avatar} status={status} />
      </div>
    </div>
  );
};

export default messageBubble;
