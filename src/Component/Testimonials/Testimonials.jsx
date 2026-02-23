import React, { useRef } from 'react'
import './Testimonials.css'
import next from '../../assets/next.png';
import back from '../../assets/back.png';
import user1 from '../../assets/user1.jpg';
import user2 from '../../assets/user2.jpg';
import user3 from '../../assets/user3.JPG';
import user4 from '../../assets/user4.jpg';



const Testimonials = () => {

    const slider = useRef();
    let tx = 0;

    const slideForward = ()=>{

       if (tx > -50){
        tx -= 25
       }
       slider.current.style.transform = `translateX(${tx}%)`;
            

    }
    const slideBackward = ()=> {
        if(tx < 0){
            tx +=25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;

    }



  return (
    <div className='testimonials'>
      <img src={next} alt="" className='next-btn' onClick={slideForward} />
      <img src={back} alt="" className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user1} alt="" />
                        <div><h3>Eho Josephine Nkombi</h3>
                        <span>UB, Cameroon</span>
                        </div>
                    </div>
                    <p>Choosing to pursue my degree at the University of Buea was one of the best decisions
                    i've ever made. The supportive community, state-of-art facilities, and commitment to academic excellence have truly exceeded my expectations.
                    </p>
                </div>
            </li>
 <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user2} alt="" />
                        <div><h3>Fongang Faith Acho</h3>
                        <span>UB, Cameroon</span>
                        </div>
                    </div>
                    <p>Choosing to pursue my degree at the University of Buea was one of the best decisions
                    i've ever made. The supportive community, state-of-art facilities, and commitment to academic excellence have truly exceeded my expectations.
                    </p>
                </div>
            </li> <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user3} alt="" />
                        <div><h3>Zemenjuoh Faith Yimnai</h3>
                        <span>UB, Cameroon</span>
                        </div>
                    </div>
                    <p>Choosing to pursue my degree at the University of Buea was one of the best decisions
                    i've ever made. The supportive community, state-of-art facilities, and commitment to academic excellence have truly exceeded my expectations.
                    </p>
                </div>
            </li> <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user4} alt="" />
                        <div><h3>Gana Gina Asang</h3>
                        <span>Ashesi, Ghana</span>
                        </div>
                    </div>
                    <p>Choosing to pursue my degree at the University of Ashesi was one of the best decisions
                    i've ever made. The supportive community, state-of-art facilities, and commitment to academic excellence have truly exceeded my expectations.
                    </p>
                </div>
            </li>
        </ul>
      </div>

    </div>
  )
}

export default Testimonials
