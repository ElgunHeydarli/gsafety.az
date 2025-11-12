import React from 'react'

type Props = {
    title: string;
}

const NewTrack: React.FC<Props> = ({ title }) => {
    return (
        <div className='product-new-track'>
            <p>
                {title}
            </p>
        </div>
    )
}

export default NewTrack