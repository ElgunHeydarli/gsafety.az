import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslates } from '../hooks/useTranslations';

type Props = {
  pagename?: string;
  colorChange?: boolean;
};

const BreadCrumb: React.FC<Props> = ({ pagename, colorChange = false }) => {
  const { translations } = useTranslates();
  const navigate = useNavigate();
  
  return (
    <section className="breadcrumb-wrapper">
      <div className="breadcrumb">
        <h5 onClick={() => navigate('/')} className="homepage">
          {translations['home']}
        </h5>
        <span className="chevron" style={{ color: colorChange ? '#484848' : '' }}>
          {'>'}
        </span>
        {pagename && (
          <h6 style={{ color: colorChange ? '#484848' : '' }} className="currenpage">
            {pagename}
          </h6>
        )}
      </div>
    </section>
  );
};

export default BreadCrumb;
