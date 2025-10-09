import React from 'react';
import Banner from './Banner';

import Cards from './Cards';
import {  useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    return (
        <div>
            <Banner></Banner>
            <Cards data={data}></Cards>
        </div>
    );
};

export default Home;