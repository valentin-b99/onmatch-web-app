import Base from 'components/layouts/Base/Base';
import LoginPage from 'components/pages/login/login';

const Login = () => (
  <Base onlyNecessary title="Login" description="Login description">
    <LoginPage />
  </Base>
);

export default Login;
