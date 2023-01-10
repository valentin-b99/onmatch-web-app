import Avatar from 'components/avatar/avatar';
import css from './messageBubble.module.scss';

import { getFileUrl } from 'utils/getFiles';

/**
 * MessageBubble component. This component is custom messageBubble.
 *
 * @param {string} avatar - Define the avatar next the messageBubble.
 * @param {string} status - Define the status of the user under the avatar next the messageBubble.
 * @param {string} message - Define the text of messageBubble.
 * @param {bool} me - Define the the user (true) of other (false)
*/

const MessageBubble = ({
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
        <Avatar src={getFileUrl(avatar, 'avatar')} status={status} />
      </div>
    </div>
  );
};

export default MessageBubble;
