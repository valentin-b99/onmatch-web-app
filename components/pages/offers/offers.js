import useTranslation from 'next-translate/useTranslation';

import { useState } from 'react';

import Card from 'components/card/card';
import Avatar from 'components/avatar/avatar';
import Select from 'components/select/select';
import Button from 'components/button/button';
import SkillCard from 'components/skillCard/skillCard';

import css from './offers.module.scss';

/**
 * Candidature page's component.
 *
 * @param {string} companyName - Define the name of the company of the job application.
 * @param {string} city - Define the localisation of the job application.
 * @param {string} avatar - Define the link of the image of the company avatar.
 * @param {string} title - Define the name of the offer for which the user is applying.
 * @param {string} description - Define the description of the offer for which the user is applying.
 * @param {Object[]} skills - Define the skills image of the user.
 * @param {number} skill.id - Define skill's id for map display's key.
 * @param {string} skill.icon - Define the skill's icon.
 * @param {string} skill.title - Define the skill's title.
 * @param {string} skill.subtitle - Define details related to skill's mastery degree. (acquired or needed)
 * @param {Object[]} offers - Define the informations of the job offer.
 * @param {number} offer.id - Define a key id for each offer of the list.
 * @param {string} offer.logo - Define each offers' logo.
 * @param {string} offer.status - Define each offers' status (new, current, expired).
 * @param {string} offer.time - Define each offers' time since publication.
 * @param {string} offer.title - Define each offer' title.
 * @param {string} offer.route - Define each offers' link leading to more detailed display of it.
 * 
*/

const OffersPage = ({
  companyName,
  city,
  avatar,
  title,
  description,
  skills = [],
  details = [],
}) => {
  const [selected, setSelected] = useState('Select');

  const handleSelect = key => value => {
    setSelected({ ...selected, [key]:value });
  };

  const { t } = useTranslation('offers');

  return (
    <div className={`${
      css.card
    } ${
      css.spacing
    }`}>
      <div className={css.content}>
        <Card background="white" padding="28-28">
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
                {t('common:spacing')}
                ~35km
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
                    {t('common:colonSpacing')}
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
