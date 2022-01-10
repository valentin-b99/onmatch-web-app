import style from './messageCard.module.scss';
import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';

const messageCard = ({
  avatar,
  name,
  message,
  time,
  status,
}) => (
  <div className={style.messageCard}>
    <Card padding="12-14">
      <div className={style.avatarMessage}>
        <div className={style.avatar}>
          <Avatar src={avatar} name={name} status={status} size="small" />
        </div>
        <div className={style.message}>
          <div className={style.messageName}>
            {name}
          </div>
          <div className={style.messageMessage}>
            {message}
          </div>
        </div>
      </div>
      <div className={style.time}>
        {time}
      </div>
    </Card>
  </div>

);

export default messageCard;
