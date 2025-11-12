import React, { ChangeEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import useGetRequest, { baseurl } from '../../../api/customRequest';
import {
  ContactInformationsInterface,
  ContactTitles,
  SocialMediaInterface,
} from '../../../api/types';
import { Loader } from '../../../ui/Loader';
import { useTranslates } from '../../../hooks/useTranslations';
import axios from 'axios';
import { toast } from 'react-toastify';

interface FormQuestions {
  id: number;
  title: string;
}

const FormContact: React.FC = () => {
  const { translations } = useTranslates();

  const { innerData: QuestionsData, dataLoading: QuestionsLoading } =
    useGetRequest<FormQuestions[]>('questions', 'form_questions_key');

  const { innerData: ContactInformationsData, dataLoading } = useGetRequest<
    ContactInformationsInterface[]
  >('contacts', 'contact_information_data_key');
  const { innerData: ContactTitles } = useGetRequest<ContactTitles>(
    'contact-titles',
    'contact_titles_key',
  );
  const { innerData: SocialsData } = useGetRequest<SocialMediaInterface[]>(
    'social-media',
    'social_media_key',
  );

  const telephone =
    ContactInformationsData && ContactInformationsData[0]
      ? ContactInformationsData[0]
      : null;
  const email =
    ContactInformationsData && ContactInformationsData[1]
      ? ContactInformationsData[1]
      : null;
  const location =
    ContactInformationsData && ContactInformationsData[2]
      ? ContactInformationsData[2]
      : null;
  const vaze =
    ContactInformationsData && ContactInformationsData[3]
      ? ContactInformationsData[3]
      : null;

  const [firstname, setFirstname] = React.useState<string>('');
  const [lastname, setLastname] = React.useState<string>('');
  const [emailv, setEmail] = React.useState<string>('');
  const [phone, setPhone] = React.useState<string>('');
  const [question, setQuestion] = React.useState<string>('');
  const [comment, setComment] = React.useState<string>('');
  const [loading, setLoading] = React.useState<boolean>(false);

  const handleSubmitForm = async () => {
    setLoading(true);
    try {
      const data = {
        first_name: firstname,
        last_name: lastname,
        email: emailv,
        phone: phone,
        question: question,
        comment: comment,
      };

      const res = await axios.post(`${baseurl}contact-requests`, data);
      if (res.data) {
        toast.success(translations['muracietiniz_gonderildi']);
        setFirstname('');
        setLastname('');
        setEmail('');
        setComment('');
        setPhone('');
        setQuestion('');
      } else {
        console.log(res.status);
      }
    } catch (error) {
      console.log(error);
      toast.error(translations['problem_oldu']);
    } finally {
      setLoading(false);
    }
  };

  if (dataLoading) return <Loader />;

  return (
    <div className="form-contact-wrapper">
      <div className="form-contact">
        <div className="left-area">
          <div className="text">
            <span className="spec">{ContactTitles?.special_title || ''}</span>
            <h2>{ContactTitles?.title || ''}</h2>
            <p>{ContactTitles?.description || ''}</p>
          </div>
          <div className="informations">
            <div className="item-info">
              <h3>{telephone?.title}</h3>
              <Link to={`tel:${telephone?.value}`} className="value">
                <img
                  src={telephone?.image ? telephone?.image : ''}
                  alt={telephone?.title}
                />
                <p>{telephone?.value}</p>
              </Link>
            </div>
            <div className="item-info">
              <h3>{email?.title}</h3>
              <Link to={`mailto:${email?.value}`} className="value">
                <img
                  src={email?.image ? email?.image : ''}
                  alt={email?.title}
                />
                <p>{email?.value}</p>
              </Link>
            </div>
            <div className="item-info">
              <h3>{location?.title}</h3>
              <Link to={vaze?.value ?? ''} target="_blank" className="value">
                <img
                  src={location?.image ? location?.image : ''}
                  alt={location?.title}
                />
                <p>{location?.value}</p>
              </Link>
            </div>
            <div className="item-info">
              <h3>{translations['social_net']}</h3>
              <div className="social">
                {SocialsData?.map((data: SocialMediaInterface) => (
                  <Link
                    to={data?.link || ''}
                    target="_blank"
                    className="social-item"
                    key={data?.id}
                  >
                    <img
                      src={data?.image ? data?.image : ''}
                      alt={data?.link?.toString()}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {/* <Link
            target="_blank"
            to={translations['waze_link'] || ''}
            className="waze-link"
          >
            <img
              src="/fa6-brands_waze.svg"
              alt="fa6-brands_waze"
              title="fa6-brands_waze"
            />
            <p>{translations['waze_link']}</p>
          </Link> */}
        </div>
        <form
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            handleSubmitForm();
          }}
          acceptCharset="UTF-8"
          className="form-content"
        >
          <div className="title-top">
            <h3>{translations['get_in_touch']}</h3>
            <p>{translations['paragraph_text']}</p>
          </div>
          <div className="inputs">
            <div className="input-field-grid">
              <div className="input-field">
                <label htmlFor="">{translations['first_name']} *</label>
                <input
                  type="text"
                  value={firstname}
                  name="first_name"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setFirstname(e.target.value)
                  }
                  required
                />
              </div>
              <div className="input-field">
                <label htmlFor="">{translations['last_name']} *</label>
                <input
                  type="text"
                  value={lastname}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setLastname(e.target.value)
                  }
                  name="last_name"
                />
              </div>
            </div>
            <div className="input-field-flex">
              <div className="input-field">
                <label htmlFor="">{translations['email']} *</label>
                <input
                  type="email"
                  value={emailv}
                  name="email"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setEmail(e.target.value)
                  }
                />
              </div>
            </div>
            <div className="input-field-flex">
              <div className="input-field">
                <label htmlFor="">{translations['phone']} *</label>
                <input
                  type="tel"
                  value={phone}
                  name="phone"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setPhone(e.target.value)
                  }
                />
              </div>
            </div>
            <div className="input-field-flex">
              <div className="input-field">
                <label htmlFor="">{translations['my_question']} *</label>
                <select
                  value={question}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                    setQuestion(e.target.value)
                  }
                >
                  <option value="">{translations['birini_secin']}</option>
                  {QuestionsLoading ? (
                    <Loader />
                  ) : (
                    QuestionsData?.map((data: FormQuestions) => (
                      <option key={data?.id} value={data?.title}>
                        {data?.title}
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>
            <div className="input-field-flex">
              <div className="input-field">
                <label htmlFor="">{translations['comment']} *</label>
                <textarea
                  name="comment"
                  placeholder="Text"
                  value={comment}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                    setComment(e.target.value)
                  }
                ></textarea>
              </div>
            </div>
            <button type="submit" disabled={loading}>
              {loading ? (
                <Loader
                  css={{ width: '20px', height: '20px', overflow: 'hidden' }}
                />
              ) : (
                translations['gonder_btn']
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormContact;
