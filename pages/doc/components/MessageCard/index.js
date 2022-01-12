import MessageCard from 'components/messageCard/messageCard';

const messageCard = () => {

    return (
        <div>
            <MessageCard avatar={'https://i.imgur.com/fttbGKi.png'} name={'Emilie Rose'} message={'Bonjour, merci beaucoup je suis très intéréssé par...'} time={'Il y a 1 heure'} status={'connected'} link={'/doc/components/Card'} />
        </div>
    );
};

export default messageCard;
