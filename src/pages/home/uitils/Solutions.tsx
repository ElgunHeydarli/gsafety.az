import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent'
import useGetRequest from '../../../api/customRequest'
import { SolutionsInterface } from '../../../api/types';
import { useTranslates } from '../../../hooks/useTranslations';

const Solutions: React.FC = () => {

    const { translations } = useTranslates();

    const { innerData } = useGetRequest<SolutionsInterface>('home-cart-sections', 'home_cart_section_key');

    return (
        innerData ? (
            <section className='solutions-wrapper' style={{ backgroundImage: `url(${innerData?.image})` }}>
                <div className="solutions">
                    <h2 className='main-text'>{innerData?.title}</h2>
                    <p>{innerData?.description}</p>
                    <div className="button-area">
                        <ButtonComponent title={translations['discover_the_gsafety']} />
                    </div>
                </div>
            </section>
        ) : null
    )
}

export default Solutions