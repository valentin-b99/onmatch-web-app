import Link from 'next/link';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import css from './messageCard.module.scss';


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
            <Avatar src={avatar} name={name} status={status} size="small" />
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
