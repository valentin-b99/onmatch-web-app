import Base from 'components/layouts/Base/Base';
import ConfirmEmailPage from 'components/pages/confirmEmail/confirmEmail';

const ConfirmEmail = () => (
  <Base onlyNecessary title="Email confirmation" description="Confirm your email here">
    <ConfirmEmailPage />
  </Base>
);

export default ConfirmEmail;
