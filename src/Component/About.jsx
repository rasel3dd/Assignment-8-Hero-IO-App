import React, { useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import downImg from '../Image/icon-downloads.png';
import starImg from '../Image/icon-ratings.png';
import reviewImg from '../Image/icon-review.png';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const About = () => {
    const {id} = useParams();
    const appId = parseInt(id);
    const card = useLoaderData();
    const singleCard = card.find(app => app.id === appId);
   const {image, title, companyName, downloads, ratingAvg, reviews, size} = singleCard;
   const [installed, setInstalled] = useState(false);
   const handleInstall = () => {
    setInstalled(true);
    toast.success(`${title} Installed Successfully!`);
   };


    

    return (
        <div className='bg-gray-200'>
           <div className='flex space-x-15 p-15'>
            <img className='rounded-3xl' src={image} alt="" />
            <div className='text-center space-y-10'>
                <div className=' space-y-3'>
                    <h1 className='text-3xl font-bold'>{title}</h1>
                    <p className='text-gray-400'> Developed by - <span className='text-blue-600 font-semibold'>{companyName}</span></p>
                </div>
                <div className="divider "></div>
                <div  className='flex space-x-20'>
                <div className='flex flex-col justify-center items-center'>
                    <img src={downImg} />
                    <p> Downloads</p>
                    <h1 className='text-4xl font-bold'>{downloads} M</h1>
                </div>
                <div className=' flex flex-col justify-center items-center'>
                    <img src={starImg} alt="" />
                    <p>Average Ratings</p>
                    <h1 className='text-4xl font-bold'>{ratingAvg}</h1>
                </div>
                <div className='flex flex-col justify-center items-center'>
                    <img src={reviewImg} alt="" />
                    <p>Total Reviews</p>
                    <h1 className='text-4xl font-bold'>{reviews}</h1>
                </div>
                </div>
                <button
                onClick={handleInstall} 
                disabled={installed}
                className='btn bg-green-300 text-3xl font-bold p-8'>{installed ? 'Installed' : `Install Now ({size} MB)`}</button>
            </div>
           </div>
           <ToastContainer />
        </div>
        
    );
};

export default About;