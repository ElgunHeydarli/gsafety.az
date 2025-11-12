import React from 'react'
import useGetRequest from '../../../api/customRequest';
import { ContactInformationsInterface } from '../../../api/types';

const Map: React.FC = () => {
    const { cachedData } = useGetRequest<ContactInformationsInterface[]>('contacts', 'contact_informationmapped_data_key');

    return (
        <div
            className="map-container"
            dangerouslySetInnerHTML={{ __html: cachedData && cachedData[3] && cachedData[3]?.value ? cachedData[3].value || "" : "" }}
        />
    );
}

export default Map;
