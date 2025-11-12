import React from 'react'
import { Link } from 'react-router-dom'
import useGetRequest from '../../../api/customRequest';
import { Logos } from '../../../api/types';

const FooterLogo: React.FC = () => {
  const { cachedData } = useGetRequest<Logos>('logos', 'logos_key');

  return (
    <Link to='/' className='footer-logo'>
      <img src={cachedData?.footer_logo || ""} alt={cachedData?.footer_alt || ""} title={cachedData?.footer_title || ""} />
    </Link>
  )
}

export default FooterLogo