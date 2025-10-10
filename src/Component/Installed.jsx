import React, { useEffect, useState } from 'react';
import { IoMdDownload } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import { toast, ToastContainer } from 'react-toastify';
import errorAppI from '../Image/App-Error.png'
import { Link } from 'react-router';
const Installed = () => {
    const [installApp, setInstallApp] = useState([]);
    const [sort, setSort] = useState('default');
    useEffect(() =>{
        const savedApps = JSON.parse(localStorage.getItem('installApp')) || [];
    setInstallApp(savedApps);
  }, []);
  const applySort = (apps, order) => {
    if ( order === 'default') return apps;
    return [...apps].sort((a, b) => {
      const as = parseFloat(a?.size) || 0;
      const bs = parseFloat(b?.size) || 0;
      return order === 'high' ? bs -as : as- bs;
    });
  };

  const handleUninstall = (id) => {
    const updatedApps = installApp.filter(app => app.id !== id);
    setInstallApp(updatedApps);
    localStorage.setItem('installApp', JSON.stringify(updatedApps));
    toast ("App uninstalled successfully");
  };
  const handleSort = (order) =>{
    setSort(order);
    const sorted = applySort(installApp, order);
    
    setInstallApp(sorted);
  };

  if (installApp.length === 0) {
    return (
      <div className='flex flex-col justify-center items-center h-screen text-center space-y-4'>
        <img src={errorAppI} alt="" />
         <h1 className='text-3xl font-bold text-gray-700'>OPPS!! APP NOT FOUND</h1>
        <p className='text-gray-500'>The App you are requesting is not found on our system.  please try another apps</p>
        <Link to='/Apps'> <button className='btn btn-primary'>Go Apps</button></Link>
      </div>
    );
  }

  return (
    <section className='bg-gray-100 min-h-screen py-10'>
     
       <div>
        <div className='text-center'>
         <h1 className='text-4xl font-bold mb-5'>Your Installed Apps</h1>
        <p className='text-gray-400 mb-5'>Explore All Trending Apps on the Market developed by us</p>
       </div>

       <div className='flex justify-between items-center p-6'>
        <h1 className='text-2xl font-bold'>1 Apps Found</h1>
       <div>
        <select 
        value={sort}
        onChange={(e) => handleSort(e.target.value)}
        defaultValue="Sort By Size" className="select select-accent">
  <option> Sort By Size</option>
  <option value="high">High To Low</option>
  <option value="low">Low To High</option>
  
</select>
       </div>
       </div>
      

        <div >
          {installApp.map((app) => (
            <div className='flex justify-between items-center p-8'>
                <div className='flex justify-center items-center space-x-5'>
                    <div key={app.id}>
              <img src={app.image} alt={app.title} className="rounded-xl w-40 h-20 mx-auto " />
              </div>
              <div>
              <h2 className='text-xl font-bold pb-4'>{app.title}</h2>
             <div className='flex justify-center items-center space-x-6'>
                <p className='flex justify-center items-center gap-2 text-pink-600'><IoMdDownload /> {app.downloads}</p>
                <p className='flex justify-center items-center gap-2 text-orange-400'><FaStar />{app.ratingAvg}</p>
              <p className=''>Size: {app.size} MB</p>
             </div>

               
              </div>
            </div>
                
                <div>
                    <button
                  onClick={() => handleUninstall(app.id)}
                  className='px-4 py-2 bg-red-500 text-white rounded-lg '>
                  Uninstall
                </button>
                </div>
            </div>
          ))}
        </div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Installed;
  