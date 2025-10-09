import React from 'react';
import errorImg from '../Image/error-404.png'
import { Link } from 'react-router';
const ErrorPage = () => {
    return (
        <div className='flex flex-col justify-center items-center bg-gray-200 p-6'>
            <img src={errorImg} alt="" />
            <div>
                <h1 className='text-3xl font-bold'> Oops, page not found!</h1>
                <p className='text-gray-500'>The page you are looking for is not available.</p>
            </div>
            <Link to='/'><button className='btn btn-primary'>Go Back</button></Link>
        </div>
    );
};

export default ErrorPage;