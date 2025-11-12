import React, { ChangeEvent, FormEvent } from 'react';
import BreadCrumb from '../../ui/BreadCrumb';
import Header from '../header/Header';
import '../../styles/component_style/login.scss';
import { useNavigate } from 'react-router-dom';
import Accordion from './Accordion';
import { baseurl } from '../../api/customRequest';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Loader } from '../../ui/Loader';
import { useAuth } from '../../hooks/useAuth';
import { useTranslates } from '../../hooks/useTranslations';
import { useSeo } from '../../hooks/useSeo';

const SignIn: React.FC = () => {
  const navigate = useNavigate();

  const { translations } = useTranslates();

  const { login } = useAuth();

  const [loading, setLoading] = React.useState<boolean>(false);
  const [email, setEmail] = React.useState<string>('');
  const [password, setPassword] = React.useState<string>('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = {
        email: email,
        password: password,
      };
      const res = await axios.post(`${baseurl}login`, data);
      if (res.data) {
        const data = res.data?.data;
        const userCredentials = {
          id: data?.user?.id,
          name: data?.user?.name,
          last_name: data?.user?.last_name,
          email: data?.user?.email,
          phone: data?.user?.phone,
        };
        login(userCredentials, data?.access_token);
        window.location.href = '/dashboard/personal-information';
      } else {
        console.log(res.status);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          toast.error(translations['credentials_invalid'], {
            position: 'bottom-right',
          });
        } else if (error.response?.status === 404) {
          toast.error(translations['not_found'], {
            position: 'bottom-right',
          });
        }
      } else {
        toast.error(translations['problem_oldu'], {
          position: 'bottom-right',
        });
      }
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const { HelmetCustom } = useSeo('login');

  return (
    <div className="login-page">
      <HelmetCustom />
      <Header />
      <BreadCrumb
        colorChange
        pagename={translations['sign_in']}
      />
      <div className="login">
        <div className="title-content">
          <h1>{translations['sign_in']}</h1>
          <img
            src="/background.svg"
            alt=""
          />
        </div>
        <div className="sign-content">
          <form
            onSubmit={(e: FormEvent<HTMLFormElement>) => handleSubmit(e)}
            className="left"
          >
            <div className="top-title">
              <h2>{translations['sign_in']}</h2>
              <p>{translations['message_two']}</p>
            </div>
            <div className="inputs">
              <div className="input-field">
                <label htmlFor="email">{translations['email']} *</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  name="email"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setEmail(e.target.value)
                  }
                />
              </div>
              <div className="input-field">
                <label htmlFor="password">{translations['pass']} *</label>
                <input
                  id="password"
                  value={password}
                  name="password"
                  type="password"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setPassword(e.target.value)
                  }
                  required
                />
                {/* <Link to='' className='forgot-password-link'>Forgot your password?</Link> */}
              </div>
            </div>
            <div className="submit-buttons">
              <button
                type="submit"
                style={{
                  backgroundColor: loading ? 'white' : '',
                  border: loading ? '1px solid orangered' : '',
                }}
              >
                {loading ? (
                  <Loader css={{ height: '20px', overflow: 'hidden' }} />
                ) : (
                  translations['sign_in']
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/create-account')}
              >
                {translations['hesab_yarat']}
              </button>
            </div>
          </form>
          <Accordion />
        </div>
      </div>
    </div>
  );
};

export default SignIn;
