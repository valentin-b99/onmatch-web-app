import OfferCard from 'components/offerCard/offerCard';

const offerCard = () => {
    return (
        <div style={{maxWidth: 379}}>
            <div style={{marginTop: 10, marginLeft: 10}}>
                <OfferCard
                    logo={'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg'}
                    status={'new'}
                    time={'il y a 48 minutes'}
                    title={'Développeur web fullstack'}
                    link={'/doc/components/Avatar/'}
                />
            </div>
            <div style={{marginTop: 10, marginLeft: 10}}>
                <OfferCard
                    logo={'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg'}
                    status={'current'}
                    time={'il y a 1 heure'}
                    title={'Développeur web fullstack'}
                    link={'/doc/components/Avatar/'}
                />
            </div>
            <div style={{marginTop: 10, marginLeft: 10}}>
                <OfferCard
                    logo={'https://upload.wikimedia.org/wikipedia/commons/4/43/Thales.svg'}
                    status={'expired'}
                    time={'il y a 22 jours'}
                    title={'Développeur web fullstack'}
                    link={'/doc/components/Avatar/'}
                />
            </div>
        </div>
    );
}

export default offerCard;