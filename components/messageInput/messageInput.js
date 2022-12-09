import Textarea from 'components/textarea/textarea';
import css from './messageInput.module.scss';

/**
 * MessageInput component. This component is custom messageInput.
 *
 * @param {int} id - Define the id of the messageInput.
 * @param {string} value - Define the text gather from the messageInput.
 * @param {Function} onChange - Define component behaviour on change event. 
 * Resize component's display.
*/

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
