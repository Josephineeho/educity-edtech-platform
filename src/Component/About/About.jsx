import React from 'react'
import './About.css';
import about from '../../assets/about.jpg';
import play from '../../assets/play.png';

const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about} alt="About Us" className='about-img'/>
        <img src={play} alt="Play Button" className='play-icon' onClick={()=>{
          setPlayState(true)}}/>
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>
At our university, we are dedicated to nurturing tomorrow's leaders today. We believe in providing a holistic education that goes beyond textbooks, fostering critical thinking, creativity, and leadership skills.</p>
<p>With state-of-the-art facilities, experienced faculty, and a commitment to excellence.</p>
<p>Whether you're pursuing a degree in engineering, business, arts, or sciences, our university offers a supportive and dynamic learning environment that empowers you to reach your full potential.</p>
      </div>
    </div>
  )
}

export default About
