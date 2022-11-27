import { useState, useEffect } from 'react';

import LayoutBase from 'components/layouts/Base/Base';
import CvThequePage from 'components/pages/cvtheque/cvThequePage';
import SidebarCvTheque from 'components/pages/cvtheque/sidebarCvTheque';
import TopbarCvTheque from 'components/pages/cvtheque/topbarCvTheque';

import { strapi } from 'redux/DataFetcher';

// TODO
export const PROFILES = [
  {
    id: 1,
    name: 'Andrew Jacobi',
    title: 'Développeur front',
    avatar: 'https://i.imgur.com/fttbGKi.png',
    skills: [
      {
        title: 'React JS',
        img: 'https://valentin-bonnet.net/assets/images/skills/web-development/react-js.png',
      },
      {
        title: 'Node JS',
        img: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
      },
      {
        title: 'Python',
        img: 'https://valentin-bonnet.net/assets/images/skills/development/python.png',
      },
      {
        title: 'Anglais',
        subtitle: '(courant)',
        img: 'https://i.imgur.com/6hLcxfc.png',
      },
    ],
    // eslint-disable-next-line max-len
    description: 'Je m’appelle Andrew, j’ai 21 ans, je possède un master en informatique et je suis plus spécialisée dans le développement Front end, je parle aussi couramment Anglais (925 TOEIC et 110 TOEFL). \nJe suis flexible est peux m’intégrer dans une équipe de développeur.',
    experiences: [
      {
        title: 'Développeur Web',
        company: 'So-Buzz',
        startDate: 'Octobre 2020',
        endDate: 'Février 2021',
      },
    ],
    educations: [
      {
        title: 'Expert en Technologies de l’Informatique',
        school: 'Epitech',
        startDate: '2015',
        endDate: '2020',
      },
      {
        title: 'Bac S',
        school: 'Lycée Cézanne',
        startDate: '2014',
        endDate: '2014',
      },
    ],
    phone: '06 58 26 66 05',
    email: 'andrew.perot@gmail.com',
    address: '3 boulevard Michelet, 13008 Marseille',
    linkedin: 'https://linkedin.com/andrew',
  },
  {
    id: 2,
    name: 'Maryline Pérot',
    title: 'Développeuse back',
    // eslint-disable-next-line max-len
    avatar: 'https://img.freepik.com/photos-gratuite/assez-souriant-joyeusement-femme-aux-cheveux-blonds-habille-desinvolture-regardant-satisfaction_176420-15187.jpg?w=2000',
    skills: [
      {
        title: 'PHP',
        img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
      },
      {
        title: 'Node JS',
        img: 'https://valentin-bonnet.net/assets/images/skills/development/node-js.png',
      },
      {
        title: 'Python',
        img: 'https://valentin-bonnet.net/assets/images/skills/development/python.png',
      },
      {
        title: 'Spring Boot',
        img: 'https://valentin-bonnet.net/assets/images/skills/web-development/spring-boot.png',
      },
      {
        title: 'Anglais',
        subtitle: '(courant)',
        img: 'https://i.imgur.com/6hLcxfc.png',
      },
    ],
    // eslint-disable-next-line max-len
    description: 'Je m’appelle Maryline, j’ai 23 ans, je possède un master en informatique et je suis plus spécialisée dans le développement Backend, je parle aussi couramment Anglais (925 TOEIC et 110 TOEFL). \nJe suis flexible est peux m’intégrer dans une équipe de développeur.',
    experiences: [
      {
        title: 'Lead développeur Web',
        company: 'Axios',
        startDate: 'Octobre 2020',
        endDate: 'Février 2021',
      },
    ],
    educations: [
      {
        title: 'Expert en Technologies de l’Informatique',
        school: 'Epitech',
        startDate: '2015',
        endDate: '2020',
      },
      {
        title: 'Bac S',
        school: 'Lycée Cézanne',
        startDate: '2014',
        endDate: '2014',
      },
    ],
    phone: '06 58 26 66 05',
    email: 'maryline.perot@gmail.com',
    address: '3 boulevard Michelet, 13008 Marseille',
    linkedin: 'https://linkedin.com/marylineperot',
  },
  {
    id: 3,
    name: 'Antoni Bascarenno',
    title: 'Architecte Logiciel',
    avatar: 'https://img.freepik.com/photos-gratuite/portrait-homme-blanc-isole_53876-40306.jpg?w=2000',
    skills: [
      {
        title: 'PHP',
        img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/2560px-PHP-logo.svg.png',
      },
      {
        title: 'C',
        img: 'https://valentin-bonnet.net/assets/images/skills/development/c.png',
      },
      {
        title: 'C++',
        img: 'https://valentin-bonnet.net/assets/images/skills/development/cpp.png',
      },
      {
        title: 'Spring Boot',
        img: 'https://valentin-bonnet.net/assets/images/skills/web-development/spring-boot.png',
      },
      {
        title: 'Anglais',
        subtitle: '(courant)',
        img: 'https://i.imgur.com/6hLcxfc.png',
      },
    ],
    // eslint-disable-next-line max-len
    description: 'Je m’appelle Maryline, j’ai 23 ans, je possède un master en informatique et je suis plus spécialisée dans le développement Backend, je parle aussi couramment Anglais (925 TOEIC et 110 TOEFL). \nJe suis flexible est peux m’intégrer dans une équipe de développeur.',
    experiences: [
      {
        title: 'Lead développeur Web',
        company: 'Axios',
        startDate: 'Octobre 2020',
        endDate: 'Février 2021',
      },
    ],
    educations: [
      {
        title: 'Expert en Technologies de l’Informatique',
        school: 'Epitech',
        startDate: '2015',
        endDate: '2020',
      },
      {
        title: 'Bac S',
        school: 'Lycée Cézanne',
        startDate: '2014',
        endDate: '2014',
      },
    ],
    phone: '06 58 26 66 05',
    email: 'maryline.perot@gmail.com',
    address: '3 boulevard Michelet, 13008 Marseille',
    linkedin: 'https://linkedin.com/marylineperot',
  },
  {
    id: 4,
    name: 'Louis Figel',
    title: 'Monteur vidéo',
    // eslint-disable-next-line max-len
    avatar: 'https://img.freepik.com/photos-gratuite/bel-homme-affaires-barbu-se-frottant-mains-ayant-affaire_176420-18778.jpg?w=2000',
    skills: [
      {
        title: 'Anglais',
        subtitle: '(courant)',
        img: 'https://i.imgur.com/6hLcxfc.png',
      },
    ],
    // eslint-disable-next-line max-len
    description: 'Je m’appelle Maryline, j’ai 23 ans, je possède un master en informatique et je suis plus spécialisée dans le développement Backend, je parle aussi couramment Anglais (925 TOEIC et 110 TOEFL). \nJe suis flexible est peux m’intégrer dans une équipe de développeur.',
    experiences: [
      {
        title: 'Lead développeur Web',
        company: 'Axios',
        startDate: 'Octobre 2020',
        endDate: 'Février 2021',
      },
    ],
    educations: [
      {
        title: 'Expert en Technologies de l’Informatique',
        school: 'Epitech',
        startDate: '2015',
        endDate: '2020',
      },
      {
        title: 'Bac S',
        school: 'Lycée Cézanne',
        startDate: '2014',
        endDate: '2014',
      },
    ],
    phone: '06 58 26 66 05',
    email: 'maryline.perot@gmail.com',
    address: '3 boulevard Michelet, 13008 Marseille',
    linkedin: 'https://linkedin.com/marylineperot',
  },
  {
    id: 5,
    name: 'Sarah Bejmadi',
    title: 'Chargée de communication',
    // eslint-disable-next-line max-len
    avatar: 'https://img.freepik.com/photos-gratuite/jeune-belle-femme-pull-chaud-rose-aspect-naturel-souriant-portrait-isole-cheveux-longs_285396-896.jpg?w=2000',
    skills: [
      {
        title: 'Office 365',
        // eslint-disable-next-line max-len
        img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Microsoft_Office_logo_%282019%E2%80%93present%29.svg/2048px-Microsoft_Office_logo_%282019%E2%80%93present%29.svg.png',
      },
      {
        title: 'Espagnol',
        subtitle: '(courant)',
        img: 'https://cdn-icons-png.flaticon.com/512/206/206724.png',
      },
      {
        title: 'Anglais',
        subtitle: '(courant)',
        img: 'https://i.imgur.com/6hLcxfc.png',
      },
    ],
    // eslint-disable-next-line max-len
    description: 'Je m’appelle Maryline, j’ai 23 ans, je possède un master en informatique et je suis plus spécialisée dans le développement Backend, je parle aussi couramment Anglais (925 TOEIC et 110 TOEFL). \nJe suis flexible est peux m’intégrer dans une équipe de développeur.',
    experiences: [
      {
        title: 'Lead développeur Web',
        company: 'Axios',
        startDate: 'Octobre 2020',
        endDate: 'Février 2021',
      },
    ],
    educations: [
      {
        title: 'Expert en Technologies de l’Informatique',
        school: 'Epitech',
        startDate: '2015',
        endDate: '2020',
      },
      {
        title: 'Bac S',
        school: 'Lycée Cézanne',
        startDate: '2014',
        endDate: '2014',
      },
    ],
    phone: '06 58 26 66 05',
    email: 'maryline.perot@gmail.com',
    address: '3 boulevard Michelet, 13008 Marseille',
    linkedin: 'https://linkedin.com/marylineperot',
  },
];

const CvTheque = () => {

  const [cvTheque, setCvthèque] = useState([]);

  useEffect(async () => {
    const listCv = await strapi.find('recruiters/cvs');
    setCvthèque(listCv);
  },[]);
  return (
    <LayoutBase
      sidebarContent={<SidebarCvTheque />}
      topbarContent={<TopbarCvTheque />}
      title="CvThèque"
    >
      {cvTheque && <CvThequePage listCvs={cvTheque} />}
    </LayoutBase>
  );
};

export default CvTheque;
