import React from 'react';
import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa";
import bannerImg from "../Image/hero.png"

const Banner = () => {
    return (
        <section className='bg-gray-100'>
            <div className='text-center pt-8 '>
                <h1 className='text-4xl font-bold '>We Build <br /> <span className='text-blue-500'>Productive</span> Apps</h1>
                <p className='mt-4'>At HERO.IO, we craft innovative apps 
                    designed to make everyday life simpler, 
                    smarter, and more exciting. 
                    <br />Our goal is to turn your ideas into digital
                     experiences that truly make an impact.</p>
            </div>
            <div className='flex justify-center items-center gap-6 mt-4'>
                <a href="https://play.google.com/store/games?hl=en" className='btn btn-primary'><FaGooglePlay /> Google Play</a>
                <a href="https://apps.apple.com/" className='btn btn-primary'><FaAppStoreIos /> App Store</a>
            </div>
            <div className=' max-w-3xl mx-auto mt-7'>
                <img src={bannerImg} alt="" />
            </div>
            <div className='text-center text-white bg-gradient-to-r from-blue-600  to-blue-400 py-8 space-y-3'>
                <h1 className='text-3xl  font-bold'>Trusted by Millions, Built for You</h1>
                <div className='flex justify-center items-center gap-20'>
                    <div>
                    <p className='text-gray-200'>Total Downloads</p>
                    <h1 className='text-5xl font-bold'>29.6M</h1>
                    <p className='text-gray-200'>21% more than last month</p>
                </div>
                <div>
                    <p className='text-gray-200'>Total Reviews</p>
                    <h1 className='text-5xl font-bold'>906K</h1>
                    <p className='text-gray-200'>46% more than last month</p>
                </div>
                <div>
                    <p className='text-gray-200'>Active Apps</p>
                    <h1 className='text-5xl font-bold'>132+</h1>
                    <p className='text-gray-200'>31 more will Launch</p>
                </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;