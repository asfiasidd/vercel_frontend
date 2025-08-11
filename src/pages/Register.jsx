import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import AuthForm from '../components/AuthForm';
import '../assets/styles.css';

const Register = () => {
  const { register } = useContext(AuthContext);

  return (
    <div className="container">
      <AuthForm type="register" onSubmit={register} />
    </div>
  );
};

export default Register;