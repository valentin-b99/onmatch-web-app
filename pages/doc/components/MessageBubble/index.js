import MessageBubble from 'components/messageBubble/messageBubble';

const messageBubble = () => {
    return (
        <div style={{ marginLeft: 50, marginTop: 50, marginRight: 50 }}>
            <MessageBubble
                avatar={'https://i.imgur.com/fttbGKi.png'}
                status={'connected'}
                message={'Merci beaucoup,\nOui je pourrais être disponible vers 16h :)'}
            />
            <div style={{ marginTop: 50 }}>

                <MessageBubble
                    avatar={'https://i.imgur.com/fttbGKi.png'}
                    status={'connected'}
                    me={true}
                    message={'Trés bien,\non se voit en appel vidéo demain alors.'}
                />
            </div>
        </div>
    );
}

export default messageBubble;