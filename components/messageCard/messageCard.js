import Link from 'next/link';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import css from './messageCard.module.scss';
import { getFileUrl } from 'utils/getFiles';


const LinkWrapper = ({ link, children }) => (
  <>
    {link ? (
      <Link href={link}>
        <a>
          {children}
        </a>
      </Link>
    ) : children}
  </>
);

/**
 * MessageCard component. This component is custom messageCard.
 *
 * @param {string} avatar - Define the avatar next the messageCard.
 * @param {string} status - Define the status of the user under the avatar on messageCard.
 * @param {string} message - Define the text of messageCard.
 * @param {string} name - Define the name of user on messageCard.
 * @param {string} time - Define the time stamp of the message.
 * @param {string} link - Define the link of the messageCard
*/

const MessageCard = ({
  avatar,
  name,
  message,
  time,
  status,
  link,
}) => (
  <LinkWrapper link={link}>
    <div className={css.messageCard}>
      <Card padding="15-20" shadow="lighter" backgroundHover="GreyExtraLightHoverDarken">
        <div className={css.avatarMessage}>
          <div className={css.avatar}>
            <Avatar src={getFileUrl(avatar, 'avatar')} name={name} status={status} size="small" />
          </div>
          <div className={css.message}>
            <div className={css.messageName}>
              {name}
            </div>
            <div className={css.messageContent}>
              {message}
            </div>
          </div>
        </div>
        <div className={css.time}>
          {time}
        </div>
      </Card>
    </div>
  </LinkWrapper>
);

export default MessageCard;
