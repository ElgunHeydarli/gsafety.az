import React, { ChangeEvent, FormEvent } from 'react'
import ButtonComponent from '../../../../ui/ButtonComponent'
import { useAuth } from '../../../../hooks/useAuth'
import axios from 'axios';
import { baseurl } from '../../../../api/customRequest';
import { toast } from 'react-toastify';
import { useTranslates } from '../../../../hooks/useTranslations';
import { useSeo } from '../../../../hooks/useSeo';

const PersonalInformation: React.FC = () => {

  const { user } = useAuth();

  const { translations } = useTranslates();

  const [firstname, setFirstname] = React.useState<string>("");
  const [lastname, setLastname] = React.useState<string>("");
  const [email, setEmail] = React.useState<string>("");
  const [phone, setPhone] = React.useState<string>("");
  // const [password, setPassword] = React.useState<string>("");
  // const [repass, setRePass] = React.useState<string>("");

  React.useEffect(() => {
    setFirstname(user?.name || "");
    setLastname(user?.last_name || "");
    setEmail(user?.email || "");
    setPhone(user?.phone || "");
  }, []);

  const [loading, setLoading] = React.useState<boolean>(false);

  const handleUpdateProfile = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data: Record<string, string> = {};

      if (firstname !== user?.name) data.name = firstname;
      if (lastname !== user?.last_name) data.last_name = lastname;
      if (email !== user?.email) data.email = email;
      if (phone !== user?.phone) data.phone = phone;

      if (Object.keys(data).length === 0) {
        toast.info(translations['hec_bir_melumat_daxil_edilmeyib']);
        setLoading(false);
        return;
      }

      const res = await axios.put(`${baseurl}profile`, data, {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("tkn_gsv")}`
        },
      });

      if (res.data) {
        toast.success(translations['melumatlar_yenilendi']);
        const data = res.data?.data;
        const userCredentials = {
          id: data?.user?.id,
          name: data?.user?.name,
          last_name: data?.user?.last_name,
          email: data?.user?.email,
          phone: data?.user?.phone,
        }
        localStorage.setItem("usr_gsv", JSON.stringify(userCredentials));
      } else {
        console.log(res.status);
      }

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const { HelmetCustom } = useSeo('dashboard_personal_information')

  return (
    <div className='component'>
      <HelmetCustom />
      <form
        acceptCharset='UTF-8'
        className='form-event'
        onSubmit={(e) => handleUpdateProfile(e)}
      >
        <div className="input-field">
          <label htmlFor="">{translations['first_name']}</label>
          <input
            type="text"
            value={firstname}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setFirstname(e.target.value)}
            required
          />
        </div>
        <div className="input-field">
          <label htmlFor="">{translations['last_name']}</label>
          <input
            type="text"
            value={lastname}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setLastname(e.target.value)}
            required
          />
        </div>
        <div className="input-field">
          <label htmlFor="">{translations['email']}</label>
          <input
            type="email"
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-field">
          <label htmlFor="">{translations['phone']}</label>
          <input type="text"
            value={phone}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
            required
          />
        </div>
        {/* <div className="input-field">
          <label htmlFor="">{translations['pass']}</label>
          <input type="password" />
        </div>
        <div className="input-field">
          <label htmlFor="">{translations['pass_again']}</label>
          <input type="password" />
        </div> */}
        <ButtonComponent
          isButton
          type="submit"
          styles={{ width: "100%", gridColumn: "span 2" }}
          title={loading ? translations['updating_title'] : translations['update_credentials']}
        />
      </form>
    </div>
  )
}

export default PersonalInformation