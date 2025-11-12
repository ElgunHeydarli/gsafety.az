import React from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { LoginDataInterface } from '../../../context/AuthContext';
import { DashNav, useDashboard } from '../../../hooks/useDashboard';
import { NavLink, Route, Routes } from 'react-router-dom';
import { BiLogOut } from 'react-icons/bi';
import { useTranslates } from '../../../hooks/useTranslations';

const ContentDashboard: React.FC = () => {
  const { translations } = useTranslates();

  const { user, logout } = useAuth();
  const ifUser: LoginDataInterface = user
    ? user
    : {
        id: 0,
        name: '',
        last_name: '',
        email: '',
        phone: '',
      };

  const { DashboardLinks } = useDashboard();

  return (
    <div className="content-dashboard">
      <section className="left-aside">
        <div className="user">
          <div className="profile">
            <img src="/user.jpeg" alt="userprofile-filler" />
          </div>
          <div className="name">
            <h4>{ifUser?.name + ' ' + ifUser?.last_name}</h4>
          </div>
        </div>
        <nav className="navigators">
          {DashboardLinks?.map((links: DashNav) => (
            <NavLink
              to={`/dashboard/${links?.route}`}
              key={links?.id}
              preventScrollReset
              className="link-item"
            >
              <img src={links?.icon || ''} alt={links?.icon} />
              <p>{links?.title}</p>
            </NavLink>
          ))}
          <button onClick={logout} type="button" className="logout-account">
            <BiLogOut color="red" fontSize={22} />
            <p>{translations['hesabdan_cix']}</p>
          </button>
        </nav>
      </section>

      <section className="right-content">
        <h3>
          {DashboardLinks?.find((l: DashNav) => {
            return `/dashboard/${l.route}` === window.location.pathname;
          })?.title || ''}
        </h3>
        <div className="route-renderer">
          <Routes>
            {DashboardLinks?.map((l: DashNav) => (
              <Route path={l?.route} element={l?.component} key={l?.id} />
            ))}
          </Routes>
        </div>
      </section>
    </div>
  );
};

export default ContentDashboard;
