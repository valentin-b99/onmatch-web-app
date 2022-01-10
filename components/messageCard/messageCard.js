import style from './messageCard.module.scss';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';

const messageCard = ({
  avatar,
  name,
  message,
  time,
  status,
  link,
}) => (
  <a href={link}>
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
  </a>

);

export default messageCard;
