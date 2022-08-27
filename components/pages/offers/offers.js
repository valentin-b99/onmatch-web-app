import { useTranslation } from 'react-i18next';
import { useState } from 'react';

import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import Select from 'components/select/select';
import Button from 'components/button/button';
import SkillCard from 'components/skillCard/skillCard';

import css from './offers.module.scss';
// eslint-disable-next-line no-unused-vars
import i18n from 'translation/i18n';

/**
 * Candidature page's component.
 *
 * @param {string} name - Define the name of the company of the job application.
 * @param {string} localisation - Define the localisation of the job application.
 * @param {string} distance - Define the distance of the job application.
 * @param {string} avatar - Define the link of the image of the company avatar.
 * @param {string} avatarBorder - Define the blue border on avatar.
 * @param {string} skillsText - Define the text above the skills.
 * @param {string} offerTitle - Define the name of the offer for which the user is applying.
 * @param {string} offerDesc - Define the description of the offer for which the user is applying.
 * @param {Array} skills - Define the skills image of the user.
 * @param {Array} offers - Define the informations of the job offer.
 * 
*/

const OffersPage = ({
  companyName,
  city,
  avatar,
  skills = [],
  title,
  description,
  details = [],
}) => {
  const [selected, setSelected] = useState('Select');

  const handleSelect = key => value => {
    setSelected({ ...selected, [key]:value });
  };

  const { t } = useTranslation('offers');

  return (
    <div className={css.card}>
      <div className={css.content}>
        <Card background="greyExtraLight" padding="28-28">
          <div className={css.profile}>
            <div className={css.avatarBorder}>
              <Avatar src={avatar} name={companyName} size="medium" />
            </div>
            <div className={css.text}>
              <div className={css.name}>
                {companyName}
              </div>
              <div className={css.localisation}>
                {city}
                <br />
                <i className="omi-map-point" />
                &nbsp;~35km
              </div>
            </div>
          </div>
          <div className={css.center}> 
            <div className={css.title}>
              <div className={css.name}>
                {title}
              </div>
              <div className={css.description}>
                {description}
              </div>
            </div>
            <div className={css.offers}>
              {details.map(offer => (
                <div className={css.offer} key={offer.id}>
                  <div className={css.text}>
                    {offer.text}
                    :
                    &nbsp;
                  </div>
                  <div className={css.select}>
                    <Select 
                      selected={selected}
                      setSelected={handleSelect(offer.select)}
                      items={offer.content}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={css.bottom}>
            <div className={css.skillText}>
              {t('skillText')}
              <Button 
                icon="add-rounded-full" 
                size="small" 
                color="blueLight" 
                background="transparent" 
                shadow="none"
              />
            </div>
            <div className={css.skills}>
              {skills.slice(0, 6).map(skill => (
                <SkillCard 
                  key={skill.id} 
                  img={skill.icon} 
                  size="large" 
                  className={css.skill} 
                  title={skill.title} 
                  subtitle={skill.subtitle} />
              ))}
              {skills.length > 6 && <SkillCard content={`+${skills.length - 6}`} size="small" className={css.skill} />}
              {skills.length === 0 && <span className={css.empty}>{t('noSkill')}</span>}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OffersPage;
