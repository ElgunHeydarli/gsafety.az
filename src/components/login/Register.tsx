import React, { ChangeEvent, FormEvent } from 'react'
import BreadCrumb from '../../ui/BreadCrumb'
import Header from '../header/Header'
import '../../styles/component_style/login.scss';
import { Link } from 'react-router-dom';
import Accordion from './Accordion';
import axios from 'axios';
import { baseurl } from '../../api/customRequest';
import { toast } from 'react-toastify';
import { Loader } from '../../ui/Loader';
import { useTranslates } from '../../hooks/useTranslations';
import { useSeo } from '../../hooks/useSeo';

const Register: React.FC = () => {

    const { translations } = useTranslates();

    const [loading, setLoading] = React.useState<boolean>(false);
    const [name, setName] = React.useState<string>("");
    const [lastName, setLastName] = React.useState<string>("");
    const [phone, setPhone] = React.useState<string>("");
    const [email, setEmail] = React.useState<string>("");
    const [password, setPassword] = React.useState<string>("");

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = {
                name: name,
                last_name: lastName,
                email: email,
                password: password,
                phone: phone,
            }
            const res = await axios.post(`${baseurl}register`, data);
            if (res.data) {
                const data = res.data?.data;
                const userCredentials = {
                    id: data?.user?.id,
                    name: data?.user?.name,
                    last_name: data?.user?.last_name,
                    email: data?.user?.email,
                    phone: data?.user?.phone,
                }
                localStorage.setItem("usr_gsv", JSON.stringify(userCredentials));
                localStorage.setItem("tkn_gsv", data.access_token ? data.access_token : '');

                window.location.href = '/dashboard/personal-information';
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(translations['problem_oldu'], {
                    position: "bottom-right"
                });
            } else {
                toast.error(`${translations['problem_oldu']} 500 error internal server error`, {
                    position: "bottom-right"
                });
            }
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const { HelmetCustom } = useSeo('register');

    return (
        <div className='register-page'>
            <HelmetCustom />
            <Header />
            <BreadCrumb colorChange pagename="Create an Account" />
            <div className="register">
                <div className="title-content">
                    <h1>Create an Account</h1>
                    <img src="/background.svg" alt="" />
                </div>
                <div className="register-content">
                    <form
                        onSubmit={(e) => handleSubmit(e)}
                        className="left"
                        acceptCharset='UTF-8'
                    >
                        <div className="top-title">
                            <h2>{translations['registered_customers']}</h2>
                            <p>{translations['title_sign']}</p>
                        </div>
                        <div className="inputs-fields">
                            <div className="input-field-grid">
                                <div className="input-field">
                                    <label htmlFor="">{translations['first_name']} *</label>
                                    <input
                                        type="text"
                                        value={name}
                                        name='name'
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                                    />
                                </div>
                                <div className="input-field">
                                    <label htmlFor="">{translations['last_name']} *</label>
                                    <input
                                        type="text"
                                        value={lastName}
                                        name='last_name'
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setLastName(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="input-field-flex">
                                <div className="input-field">
                                    <label htmlFor="">{translations['email']} *</label>
                                    <input
                                        type="email"
                                        value={email}
                                        name='email'
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="input-field-flex">
                                <div className="input-field">
                                    <label htmlFor="">{translations['phone']} *</label>
                                    <input
                                        type="tel"
                                        value={phone}
                                        name='phone'
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="input-field-flex">
                                <div className="input-field">
                                    <label htmlFor="">{translations['pass']} *</label>
                                    <input
                                        type="password"
                                        value={password}
                                        name='password'
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                                    />
                                    <div className="link-main">
                                        <p>{translations['have_ac']}</p>
                                        <Link to='/sign-in' className='link'>{translations['sign_in']}</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="submit-buttons">
                            <button type='submit'>
                                {loading ? <Loader css={{ height: "30px", overflow: "hidden" }} /> : translations['hesab_yarat']}
                            </button>
                        </div>
                    </form>
                    <Accordion />
                </div>
            </div>
        </div>
    )
}

export default Register