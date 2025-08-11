import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import AuthForm from '../components/AuthForm';
import '../assets/styles.css';

const Login = () => {
  const { login } = useContext(AuthContext);

  return (
    <div className="container">
      <AuthForm type="login" onSubmit={login} />
    </div>
  );
};

export default Login;