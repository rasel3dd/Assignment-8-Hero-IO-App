import React, { useEffect, useState } from 'react';
import { IoMdDownload } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router';
import errorAppI from '../Image/App-Error.png'
const AllApps = () => {
    const [allApps, setAllApps] = useState([]);
    const [searchApp, setSearchApp] = useState('');
    const [filterApp, setFilterApp] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetch('/all.json')
        .then((res) => res.json())
        .then (data => {
          setAllApps(data);
          setFilterApp(data);
          setLoading(false);
        });
        
  }, []);
  useEffect(() =>{
    setLoading(true);
    const delay = setTimeout(() => {
    const results = allApps.filter(app =>
      app.title.toLowerCase().includes(searchApp.toLowerCase())
    );
    setFilterApp(results);
    setLoading(false);
  },400);
  return() => clearTimeout(delay);},
  [searchApp, allApps]);

    return (
      
      <div className='bg-gray-200 '>
        <div className='text-center py-6 '>
          <h1 className='text-3xl font-bold'>Our All Applications</h1>
          <p className='text-gray-500'>Explore All Apps on the Market developed by us. We code for Millions</p>
        </div>
        <div className='px-8 flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>({filterApp.length}) Apps Found </h1>
          <div>
            <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search"
  value={searchApp}
  onChange={(e) => setSearchApp(e.target.value)}
   required placeholder="Search App" />
</label>
          </div>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-8  gap-3'>
          {loading ? (
          <div className="flex justify-center items-center col-span-full py-20">
            <div className="w-12 h-12 border-4 border-gray-400 border-t-blue-500 rounded-full animate-spin"></div>
          </div>):
          
          filterApp.length > 0 ?
           (filterApp.map((app) => (
            <Link to={`/About/${app.id}`}>
            <div
            key={app.id}
            className="bg-base-100 w-[300px] shadow-sm">
           <figure>
    <img className='p-4 rounded-3xl'
      src={app.image}
       />
  </figure>
            <div className="p-4">
                
                <p>{app.title}</p>
                </div>
                <div className=" flex justify-between items-center p-4">
                  <button className="btn "><IoMdDownload /> {app.downloads}M</button>
                  <button className="btn "><FaStar /> {app.ratingAvg}</button>
                </div>
          </div>
            </Link>
              
            
           ))) :(
            <div className='flex flex-col justify-center items-center  text-center space-y-4'>
                    <img src={errorAppI} alt="" />
                     <h1 className='text-3xl font-bold text-gray-700'>OPPS!! APP NOT FOUND</h1>
                    <p className='text-gray-500'>The App you are requesting is not found on our system.  please try another apps</p>
                     
                  </div>
            )};
        </div>
        </div>
      
    );
};

export default AllApps;