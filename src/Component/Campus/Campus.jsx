import React from 'react'
import './Campus.css'
import proggg_1 from '../../assets/proggg_1.jpg';
import hero from '../../assets/hero.jpg';
import use from '../../assets/use.jpg';
import about from '../../assets/about.jpg';
import next from '../../assets/next.png';



const Campus = () => {
  return (
    <div className='campus'>
      <div className="gallery">
        <img src={proggg_1} alt="" />
        <img src={about} alt="" />
        <img src={use} alt="" />
        <img src={hero} alt="" />
      </div>
      <button className='btn dark-btn'>See more here <img src={next} alt="" /></button>
    </div>
  )
}

export default Campus
