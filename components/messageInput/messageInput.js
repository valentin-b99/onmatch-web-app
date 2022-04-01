import Textarea from 'components/textarea/textarea';
import css from './messageInput.module.scss';

const MessageInput = ({
  id,
  value,
  onChange,
}) => (
  <Textarea
    id={id}
    placeholder="Saisissez votre message ici"
    minLine="1"
    maxLine="15"
    autoResize
    noResize
    value={value}
    onChange={onChange}
    autofocus
    classNames={css.messageInput}
  />
);

export default MessageInput;
