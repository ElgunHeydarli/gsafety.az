import React from 'react'
import { FaMinus, FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import useGetRequest from '../../api/customRequest';
import { useTranslates } from '../../hooks/useTranslations';

interface AccordType {
    id: number;
    title: string;
    description: string;
}

const Accordion: React.FC = () => {
    const { translations } = useTranslates();
    const { innerData } = useGetRequest<AccordType[]>('home-questions', 'form_questions_data_key');
    const hasData = innerData && innerData?.length > 0 ? innerData : [];

    const [accord, setAccord] = React.useState<number | null>(1);
    const handleAccord = (id: number | null) => {
        setAccord((prev) => prev === id ? null : id);
    }


    return (
        <div className='accordion' style={{ display: hasData?.length > 0 ? "flex" : "none" }}>
            <h3>{translations['none_reg_clients']}</h3>
            <div className="accordion-container">
                {hasData && innerData?.map((data: AccordType) => (
                    <div key={data?.id} className="accord-item">
                        <div className={`head-accord ${accord === data?.id ? 'active-head' : ''}`}
                            onClick={() => handleAccord(data?.id)}
                        >
                            {accord === data?.id ? (
                                <FaMinus className='icon' />
                            ) : (
                                <FaPlus className='icon' />
                            )}
                            <h3>{data?.title}</h3>
                        </div>
                        {accord === data?.id && (
                            <div className="content">
                                <p>{data?.description}</p>
                                <Link to='/create-account' className='registration-form-button'>
                                    {translations['registration_form']}
                                </Link>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Accordion