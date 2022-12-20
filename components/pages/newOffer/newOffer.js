import useTranslation from 'next-translate/useTranslation';

import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

import Select from 'react-select';

import css from './newOffer.module.scss';
import { strapi } from '../../../redux/DataFetcher';
import Input from '../../input/input';
import Button from '../../button/button';

/**
 * New offer page's component.
 *
*/

const NewOfferPage = () => {
  const { t } = useTranslation('newOffer');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [educationsRequired, setEducationsRequired] = useState('');
  const [experiencesRequired, setExperiencesRequired] = useState('');
  const [jobContracts, setJobContracts] = useState([]);
  const [jobPositionTakings, setJobPositionTakings] = useState([]);
  const [questionOne, setQuestionOne] = useState(t('defaultQuestions.1'));
  const [questionTwo, setQuestionTwo] = useState(t('defaultQuestions.2'));
  const [questionThree, setQuestionThree] = useState(t('defaultQuestions.3'));
  const [skills, setSkills] = useState([]);
  const [selectedJobContractsOptions, setSelectedJobContractsOptions] = useState(null);
  const [selectedJobPositionTakingsOptions, setSelectedJobPositionTakingsOptions] = useState(null);
  const [selectedSkillsOptions, setSelectedSkillsOptions] = useState(null);

  const submitForm = async event => {
    event.preventDefault();

    await strapi.request('post', 'recruiters/job-offers', {
      data: {
        jobOffer: {
          description,
          title,
          educationsRequired,
          experiencesRequired,
        },
        jobSalary: {
          min: 15000,
          max: 30000,
        }, // @todo
        jobOfferQuestions: [ // @todo
          { uuid: uuidv4(), text: questionOne },
          { uuid: uuidv4(), text: questionTwo },
          { uuid: uuidv4(), text: questionThree },
        ],
        jobContracts: selectedJobContractsOptions,
        jobPositionTakings: selectedJobPositionTakingsOptions,
        skills: selectedSkillsOptions,
      },
    });

    window.location.href = '/';
  };

  useEffect(async () => {
    const _jobContracts = await strapi.find('jobs/contracts');
    const jobContractsOptions = [];
    _jobContracts.map(jobContract => (
      jobContractsOptions.push({ value: jobContract.id, label: t(`contracts.${ jobContract.name }`) })
    ));
    setJobContracts(jobContractsOptions);

    const _jobPositionTakings = await strapi.find('jobs/position-takings');
    const jobPositionTakingsOptions = [];
    _jobPositionTakings.map(jobPositionTaking => (
      jobPositionTakingsOptions.push(
        { value: jobPositionTaking.id, label: t(`jobPositionTakings.${ jobPositionTaking.name }`) }
      )
    ));
    setJobPositionTakings(jobPositionTakingsOptions);

    const _skills = await strapi.find('skills');
    const skillsOptions = [];
    _skills.map(skill => skillsOptions.push({ value: skill.id, label: t(`skills.${ skill.name }`) }));
    setSkills(skillsOptions);
  }, []);

  return (
    <div className={css.modalContainer}>
      <div>
        <form onSubmit={submitForm}>
          <Input
            id="title"
            type="title"
            label={t('title')}
            value={title}
            onChange={e => setTitle(e.target.value)}
            className={css.input}
          />
          <Input
            id="description"
            type="description"
            label={t('description')}
            value={description}
            onChange={e => setDescription(e.target.value)}
            className={css.input}
          />
          <Input
            id="educationsRequired"
            type="educationsRequired"
            label={t('educationsRequired')}
            value={educationsRequired}
            onChange={e => setEducationsRequired(e.target.value)}
            className={css.input}
          />
          <Input
            id="experiencesRequired"
            type="experiencesRequired"
            label={t('experiencesRequired')}
            value={experiencesRequired}
            onChange={e => setExperiencesRequired(e.target.value)}
            className={css.input}
          />
          <div className={css.selectContainer}>
            <Select
              placeholder={t('selectJobContractsPlaceholder')}
              options={jobContracts}
              onChange={
                e => {setSelectedJobContractsOptions(Array.isArray(e) ? e.map(value => value.value) : [])}
              }
              isMulti
            />
          </div>
          <div className={css.selectContainer}>
            <Select
              placeholder={t('selectJobPositionTakingsPlaceholder')}
              options={jobPositionTakings}
              onChange={
                e => {setSelectedJobPositionTakingsOptions(Array.isArray(e) ? e.map(value => value.value) : [])}
              }
              isMulti
            />
          </div>
          <div className={css.selectContainer} style={{ marginBottom: 25 }}>
            <Select
              placeholder={t('selectSkillsPlaceholder')}
              options={skills}
              onChange={e => {setSelectedSkillsOptions(Array.isArray(e) ? e.map(skill => skill.value) : [])}}
              isMulti
            />
          </div>
          <Input
            id="questionOne"
            type="questionOne"
            label={t('questions.1')}
            value={questionOne}
            onChange={e => setQuestionOne(e.target.value)}
            className={css.input}
          />
          <Input
            id="questionTwo"
            type="questionTwo"
            label={t('questions.2')}
            value={questionTwo}
            onChange={e => setQuestionTwo(e.target.value)}
            className={css.input}
          />
          <Input
            id="questionThree"
            type="questionThree"
            label={t('questions.3')}
            value={questionThree}
            onChange={e => setQuestionThree(e.target.value)}
            className={css.input}
          />
          <Button className={css.btn} size="large" primary onClick={submitForm}>
            Créer
          </Button>
        </form>
      </div>
    </div>
  );
};

export default NewOfferPage;
