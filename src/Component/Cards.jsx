import React, { Suspense,  } from 'react';

import HomeCard from './HomeCard';
import { Link } from 'react-router';

const Cards = ({data}) => {
    
    return (
        <div>
            <div className='text-center bg-gray-200 pt-8'>
                <h1 className='text-4xl font-bold'>Trending Apps</h1>
                <p className='text-gray-600'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            <Suspense fallback ={<span>loading......</span>}>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-8 bg-gray-200 gap-3'>
                {
    data.map((singleCard) =><HomeCard key={singleCard.id} singleCard={singleCard}></HomeCard>)
}

            </div>
            </Suspense>
            <div className='text-center'>
                <Link to='/Apps'><button className='btn'>Show All</button></Link>
            </div>
        </div>
    );
};

export default Cards;