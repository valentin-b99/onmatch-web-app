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
 * @param {string} name - Define the name of the company of the job application.
 * @param {string} localisation - Define the localisation of the job application.
 * @param {string} avatar - Define the link of the image of the company avatar.
 * @param {string} avatarBorder - Define the blue border on avatar.
 * @param {string} offerTitle - Define the name of the offer for which the user is applying.
 * @param {string} offerDesc - Define the description of the offer for which the user is applying.
 * @param {string} skillsText - Define the text above the skills.
 * @param {Array} skills - Define the skills image of the user.
 * @param {Array} offers - Define the informations of the job offer.
 * @param {Array} offersItems - Define the informations of the job offer.
 * 
*/

const OffersPage = ({
  name,
  localisation,
  distance,
  avatar,
  avatarBorder = true,
  skillsText,
  skills = [],
  offerTitle,
  offerDesc,
}) => {
  const [selected, setSelected] = useState({
    contract: 'type de contrat',
    appointment: 'prises de poste',
    education: 'formation',
    experience: 'expérience',
    salary: 'salaire',
  });

  const handleSelect = key => value => {
    setSelected({ ...selected, [key]:value });
  };

  return (
    <div className={css.card}>
      <div className={css.content}>
        <Card background="greyExtraLight" padding="28-28">
          <div className={css.profile}>
            <div className={`${avatarBorder ? css.avatarBorder : ''}`}>
              <Avatar src={avatar} name={name} size="medium" />
            </div>
            <div className={css.text}>
              <div className={css.name}>
                {name}
              </div>
              <div className={css.localisation}>
                {localisation}
                <br />
                <i className="omi-map-point" />
                &nbsp;
                ~
                {distance}
                km
              </div>
            </div>
          </div>
          <div className={css.center}> 
            {offerTitle && (
              <div className={css.title}>
                <div className={css.name}>
                  {offerTitle}
                </div>
                <div className={css.description}>
                  {offerDesc}
                </div>
              </div>
            )}
            <div className={css.offers}>
              <div className={css.offer}>
                Type de contract :
                <div className={css.select}>
                  <Select 
                    selected={selected.contract}
                    setSelected={handleSelect('contract')}
                    items={[
                      { value: 'CDD', label: 'CDD' },
                      { value: 'CDI', label: 'CDI' },
                      { value: 'Stage', label: 'Stage' },
                    ]}
                  />
                </div>
              </div>
              <div className={css.offer}>
                Prise de Poste :
                <div className={css.select}>
                  <Select 
                    selected={selected.appointment}
                    setSelected={handleSelect('appointment')}
                    items={[
                      { value: '2 mois', label: '2 mois' },
                    ]}
                  />
                </div>
              </div>
              <div className={css.offer}>
                Formation :
                <div className={css.select}>
                  <Select 
                    selected={selected.education}
                    setSelected={handleSelect('education')}
                    items={[
                      { value: 'BAC+3', label: 'BAC+3' },
                    ]}
                  />
                </div>
              </div>
              <div className={css.offer}>
                Expérience :
                <div className={css.select}>
                  <Select 
                    selected={selected.experience}
                    setSelected={handleSelect('experience')}
                    items={[
                      { value: 'Developpement: 4ans', label: 'Developpement: 4ans' },
                    ]}
                  />
                </div>
              </div>
              <div className={css.offer}>
                Salaire :
                <div className={css.select}>
                  <Select 
                    selected={selected.salary}
                    setSelected={handleSelect('salary')}
                    items={[
                      { value: '25K/35K annuel', label: '25K/35K annuel' },
                      { value: '42K annuel', label: '42K annuel' },
                      { value: '420K annuel', label: '420K annuel' },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className={css.bottom}>
            <div className={css.skillText}>
              {skillsText}
              <Button 
                icon="add-rounded-full" 
                size="small" 
                color="blueLight" 
                background="transparent" 
                shadow="none"/>
            </div>
            <div className={css.skills}>
              {skills.slice(0, 6).map(skill => (
                <SkillCard 
                  key={skill.id} 
                  img={skill.img} 
                  size="large" 
                  className={css.skill} 
                  title={skill.title} 
                  subtitle={skill.subtitle} />
              ))}
              {skills.length > 6 && <SkillCard content={`+${skills.length - 6}`} size="small" className={css.skill} />}
              {skills.length === 0 && <span className={css.empty}>Aucun skills</span>}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OffersPage;
