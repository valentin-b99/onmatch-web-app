import useTranslation from 'next-translate/useTranslation';

import Base from 'components/layouts/Base/Base';
import ConfirmEmailPage from 'components/pages/confirmEmail/confirmEmail';

const ConfirmEmail = () => {
  
  const { t } = useTranslation('confirmEmail');

  return (
    <Base onlyNecessary title={t('confirmYourEmail')} description={t('confirmYourEmail')}>
      <ConfirmEmailPage />
    </Base>
  );
};

export default ConfirmEmail;
