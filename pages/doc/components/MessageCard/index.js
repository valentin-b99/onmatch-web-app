import MessageCard from 'components/messageCard/messageCard';

const messageCard = () => {

    return (
        <div>
            <MessageCard avatar={'https://i.imgur.com/fttbGKi.png'} name={'Emilie Rose'} message={'Bonjour, merci beaucoup je suis très intéréssé par...'} time={'Il y a 1 heure'} status={'connected'} link={'http://localhost:3000/doc/components/MessageCard'} />
        </div>
    );
};

export default messageCard;
