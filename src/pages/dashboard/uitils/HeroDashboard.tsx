import React from 'react';
import Header from '../../../components/header/Header';
import BreadCrumb from '../../../ui/BreadCrumb';
import { useTranslates } from '../../../hooks/useTranslations';

const HeroDashboard: React.FC = () => {
  const { translations } = useTranslates();

  return (
    <div
      className="hero-dashboard-wrapper"
      style={{ backgroundImage: "url('/basic.png')" }}
    >
      <div className="hero-dashboard">
        <Header classHeader />
        <BreadCrumb pagename={translations['account_title']} />
        <div className="text-container">
          <h1>{translations['account_title']}</h1>
        </div>
      </div>
    </div>
  );
};

export default HeroDashboard;
