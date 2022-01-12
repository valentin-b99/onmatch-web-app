import style from './offerCard.module.scss';
import Card from 'components/card/card';

const offerCard = ({
    logo,
    status,
    time,
    title,
}) => {
    //status: new, current, expired

    const statusClass = status === 'new' ? style.statusNew : status === 'current' ? style.statusCurrent : style.statusExpired;
    const statusText = status === 'new' ? 'Nouvelle offre' : status === 'current' ? 'Offre en cours' : 'Offre expirée';
    
    return (
    <div className={style.offerCard}>
    <Card padding="12-14" shadow="lighter">
        <div className={style.offerCard_header}>
            <div className={style.offerCard_title}>
                {title}
            </div>
            <div className={style[`status${stringCapitalize(status)}`]}>
                {statusText}
            </div>
        </div>
        <div className={style.offerCard_logo}>
            <img src={logo} alt="logo" />
        </div>
        <div className={style.offerCard_time}>
            {time}
        </div>
    </Card>
    </div>
    );
};

export default offerCard;