import React from 'react'
import { Link } from 'react-router-dom';
import useGetRequest from '../../../api/customRequest';
import { SocialFooterType } from '../../../api/types';

const FooterSocial: React.FC = () => {

    const { innerData } = useGetRequest<SocialFooterType[]>('social-footer', 'social_footer_data_key');

    return (
        <div className='social-grid-footer'>
            {innerData?.map((data: SocialFooterType) => (
                <Link to={data?.link || ''} target='_blank' key={data?.id} className='social-item'>
                    <img src={data?.image} alt={data?.link} />
                </Link>
            ))}
        </div>
    )
}

export default FooterSocial