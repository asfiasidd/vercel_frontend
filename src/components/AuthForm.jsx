import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import '../assets/styles.css';

const AuthForm = ({ type, onSubmit }) => {
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const initialValues = {
    username: '',
    email: '',
    password: '',
    ...(type === 'register' && { confirmPassword: '' })
  };

  const validationSchema = Yup.object({
    username: Yup.string().required('Username is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    ...(type === 'register' && {
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Confirm Password is required')
    })
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await onSubmit(values);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.msg || 'An error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2>{type === 'login' ? 'Login' : 'Register'}</h2>
      {error && <p className="error-message">{error}</p>}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="form-group">
              <label>Username</label>
              <Field type="text" name="username" />
              <ErrorMessage name="username" component="div" className="error-message" />
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <Field type="email" name="email" />
              <ErrorMessage name="email" component="div" className="error-message" />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <Field type="password" name="password" />
              <ErrorMessage name="password" component="div" className="error-message" />
            </div>
            
            {type === 'register' && (
              <div className="form-group">
                <label>Confirm Password</label>
                <Field type="password" name="confirmPassword" />
                <ErrorMessage name="confirmPassword" component="div" className="error-message" />
              </div>
            )}
            
            <button type="submit" disabled={isSubmitting} className="btn">
              {isSubmitting ? 'Submitting...' : type === 'login' ? 'Login' : 'Register'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AuthForm;