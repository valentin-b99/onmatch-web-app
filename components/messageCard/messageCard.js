import Link from 'next/link';
import style from './messageCard.module.scss';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';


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

const messageCard = ({
  avatar,
  name,
  message,
  time,
  status,
  link,
}) => (
  <LinkWrapper link={link}>
    <div className={style.messageCard}>
      <Card padding="15-20" shadow="lighter">
        <div className={style.avatarMessage}>
          <div className={style.avatar}>
            <Avatar src={avatar} name={name} status={status} size="small" />
          </div>
          <div className={style.message}>
            <div className={style.messageName}>
              {name}
            </div>
            <div className={style.messageContent}>
              {message}
            </div>
          </div>
        </div>
        <div className={style.time}>
          {time}
        </div>
      </Card>
    </div>
  </LinkWrapper>
);

export default messageCard;
