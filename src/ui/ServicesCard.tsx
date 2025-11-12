import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ServicesInterfaceFeature } from '../api/types';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../context/Atom';

export interface ServicesInterface {
  id: number;
  title: string;
  image: string;
}

interface Props {
  data: ServicesInterfaceFeature;
}

const ServicesCard: React.FC<Props> = ({ data }) => {
  const navigate = useNavigate();
  const lang = useRecoilValue(SelectedLanguageState);

  return (
    <article
      onClick={() => {
        navigate(`/service/${lang}/${data?.slug[lang as keyof typeof data.slug]}`);
      }}
      style={{
        backgroundImage: `url(${data?.image1 || data?.image2 || ''})`,
        cursor: 'pointer',
      }}
      className="services-card"
    >
      <h2>{data?.title}</h2>
    </article>
  );
};

export default ServicesCard;
