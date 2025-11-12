import React from 'react'

type Props = {
    css?: React.CSSProperties;
}

type Loader = {
    id: string;
}

const LoaderData: Loader[] = [
    {
        id: 'sq1',
    },
    {
        id: 'sq2',
    },
    {
        id: 'sq3',
    },
    {
        id: 'sq4',
    },
    {
        id: 'sq5',
    },
    {
        id: 'sq6',
    },
    {
        id: 'sq7',
    },
    {
        id: 'sq8',
    },
    {
        id: 'sq9',
    },
]

export const Loader: React.FC<Props> = ({ css }) => {
    return (
        <div className='loader-container' style={css}>
            <div className="loader">
                {LoaderData?.map((data: Loader, i: number) => (
                    <div key={i} className="loader-square" id={data.id}></div>
                ))}
            </div>
        </div>
    )
}
