import React, { useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import downImg from '../Image/icon-downloads.png';
import starImg from '../Image/icon-ratings.png';
import reviewImg from '../Image/icon-review.png';
import { ToastContainer, toast } from 'react-toastify';


const About = () => {
    const {id} = useParams();
    const appId = parseInt(id);
    const card = useLoaderData();
    const singleCard = card.find(app => app.id === appId);
   const {image, title, companyName, downloads, ratingAvg, reviews, size, description} = singleCard;
   const [installed, setInstalled] = useState(() => {
    const installApp = JSON.parse (localStorage.getItem('installApp')) || [] ;
    return installApp.some(app => app.id === appId);
   });
   const handleInstall = () => {
    const installApp =JSON.parse(localStorage.getItem ('installApp')) || [];
    if (!installApp.some(app => app.id === appId)) {
        installApp.push(singleCard);
        localStorage.setItem('installApp', JSON.stringify(installApp));
        toast.success(`${title} Installed Successfully!`);
    } else{
        toast.info(`${title} is already installed.`);
    }
    setInstalled(true);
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
                className='btn bg-green-300 text-3xl font-bold p-8'>{installed ? 'Installed' : `Install Now (${size} MB)`}</button>
            </div>
           </div>
           <div><h1>Rechart</h1></div>
           <div className='px-8 space-y-5'>
            <h1 className='text-2xl font-semibold'>Description</h1>
            <p>{description}</p>
           </div>
           <ToastContainer />
        </div>
        
    );
};

export default About;