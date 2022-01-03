import Avatar from 'components/avatar/avatar';
import style from './messageBubble.module.scss';

const messageBubble = ({
    avatar,
    status,
    me,
    message,
}) => {

    const messageWithLineBreak = message.split('\n').join('<br />');
    const messageWithLineBreakHtml = { __html: messageWithLineBreak };

    return (
        <div className={`${me ? style.messageBubble_me : style.messageBubble_other}`}>
            <div>
                <div className={style.messageBubble_message_content} dangerouslySetInnerHTML={messageWithLineBreakHtml} />
            </div>
            <div className={`${me ?  style.messageBubble_avatar_me : style.messageBubble_avatar_other}`}>
                <Avatar src={avatar} status={status} />
            </div>
        </div>
    );
};

export default messageBubble;
