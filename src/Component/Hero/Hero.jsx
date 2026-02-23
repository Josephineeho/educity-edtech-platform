import React from 'react'
import './Hero.css';
import next from '../../assets/next.png';

function Hero() {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>We ensure better education for a better world</h1>
        <p>Education is the key and our cutting-edge curriculum is designed to equip students with the experiences, skills and knowledge they need to succeed in the rapidly evolving world. 
        </p>
        <button className="btn">Explore More <img src={next} alt="Arrow"/></button>
      </div>
    </div>
  )
}

export default Hero
