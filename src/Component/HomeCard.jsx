import React from 'react';
import { IoMdDownload } from "react-icons/io";
import { FaStar } from "react-icons/fa";


const HomeCard = ({singleCard}) => {
    const {image, title, ratingAvg, downloads} = singleCard;
    return (
        <div >
           
            <div className=" bg-base-100 w-[300px] shadow-sm">
  <figure>
    <img className='p-4 rounded-3xl'
      src={image}
       />
  </figure>
  <div className="p-4">
    
    <p>{title}</p>
    </div>
    <div className=" flex justify-between items-center p-4">
      <button className="btn "><IoMdDownload /> {downloads}M</button>
      <button className="btn "><FaStar /> {ratingAvg}</button>
    </div>
  
</div>
        </div>
    );
};

export default HomeCard;