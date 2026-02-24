import React from 'react'
import './Programs.css';
import prog from '../../assets/prog.jpg';
import prog_1 from '../../assets/prog_1.jpg';
import prog_2 from '../../assets/prog_2.jpg';
import progg from '../../assets/progg.jpeg';
import progg_1 from '../../assets/progg_1.png';
import progg_2 from '../../assets/progg_2.png';

const Programs = () => {
  return (
    <div className='programs' >
      <div className="program">
        <img src={prog} alt="Program1" />
        <div className="caption">
            <img src={progg} alt="" />
            <p>Graduation Degree</p>
        </div>
        </div>
        <div className="program">
        <img src={prog_1} alt="Program2" />
        <div className="caption">
            <img src={progg_1} alt="" />
            <p>Masters Degree</p>
        </div>        
        </div>
        <div className="program">
        <img src={prog_2} alt="Program3" />
        <div className="caption">
            <img src={progg_2} alt="" />
            <p>Post Graduation</p>
        </div>        
        </div>
      
    </div>
  )
}

export default Programs
