import React from 'react'
import { Link } from 'react-router-dom'
import useGetRequest from '../../../api/customRequest'
import { Logos } from '../../../api/types';
import { Loader } from '../../../ui/Loader';

const Logo: React.FC = () => {

  const { innerData, dataLoading } = useGetRequest<Logos>('logos', 'logos_key');

  if (dataLoading) return <Loader css={{ width: "40px", height: "40px", overflow: "hidden" }} />

  return (
    <Link to='/' className='top-header-logo'>
      <img src={innerData?.header_logo || ""} alt={innerData?.header_alt || ''} title={innerData?.header_title || ''} />
    </Link>
  )
}

export default Logo