import { useState, useEffect } from 'react';

import LayoutBase from 'components/layouts/Base/Base';
import CvThequePage from 'components/pages/cvtheque/cvThequePage';
import SidebarCvTheque from 'components/pages/cvtheque/sidebarCvTheque';
import TopbarCvTheque from 'components/pages/cvtheque/topbarCvTheque';
import { strapi } from 'redux/DataFetcher';

const CvTheque = () => {
  const [cvTheque, setCvtheque] = useState([]);
  const [filteredCvTheque, setFilteredCvTheque] = useState([]);
  
  useEffect(async () => {
    const listCv = await strapi.find('recruiters/cvs');
    setCvtheque(listCv);
    setFilteredCvTheque(listCv);
  },[]);
 
  const filterCV = cvFilterValue => {
    const sortedCvs = cvTheque.filter(user => (
      user?.userInformation?.lastName.toLowerCase().includes(cvFilterValue.toLowerCase()) 
      || user?.userInformation?.firstName.toLowerCase().includes(cvFilterValue.toLowerCase()) 
    ));
    setFilteredCvTheque(sortedCvs);  
  };

  const filterLocation = locationFilterValue => {
    const sortedCvs = cvTheque.filter(user => (
      user?.userInformation?.city.toLowerCase().includes(locationFilterValue.toLowerCase())
    ));
    setFilteredCvTheque(sortedCvs);  
  };

  const filterCompetence = competenceFilterValue => {
    const sortedCvs = cvTheque.filter(user => (
      user?.userInformation?.title.toLowerCase().includes(competenceFilterValue.toLowerCase())
    ));
    setFilteredCvTheque(sortedCvs);  
  };

  return (
    <LayoutBase
      sidebarContent={<SidebarCvTheque filterCV={filterCV} 
        filterLocation={filterLocation} filterCompetence={filterCompetence}/>}
      topbarContent={<TopbarCvTheque />}
      title="CvThèque"
    >
      {cvTheque && <CvThequePage listCvs={filteredCvTheque} />}
    </LayoutBase>
  );
};

export default CvTheque;