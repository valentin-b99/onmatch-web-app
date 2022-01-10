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
        <div className={`${me ? style.messageBubbleMe : style.messageBubbleOther}`}>
            <div className={style.messageBubbleMessageContent} dangerouslySetInnerHTML={messageWithLineBreakHtml} />
            <div className={`${me ? style.messageBubbleAvatarMe : style.messageBubbleAvatarOther}`}>
                <Avatar src={avatar} status={status} />
            </div>
        </div>
    );
};

export default messageBubble;