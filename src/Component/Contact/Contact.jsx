import React from 'react'
import './Contact.css';
import msg from '../../assets/msg.png';
import mail from '../../assets/mail.png';
import phone from '../../assets/phone.png';
import location from '../../assets/location.png';
import next from '../../assets/next.png'




const Contact = () => {

  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "3bce36f7-d089-460d-80b9-0140354f735b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
      event.target.reset
    }
  };



  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send us a message <img src={msg} alt="" /></h3>
        <p>Feel free to reach out through contact form or find our contact information below.
        Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our University community.
        </p>
        <ul> 
            <div className="mail">
            <li>josephinenkombi@gmail.com <img src={mail} alt="" /></li>
            </div>
            <li>+237-652-140-194 <img src={phone} alt="" /></li>
            <li>Buea, Cameroon <img src={location} alt="" /></li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label >Your name</label>
          <input type="text" name='name' placeholder='Enter your name' required />
          <label>Phone Number</label>
          <input type="tel" name='phone' placeholder='Enter your mobile number' required />
          <label>Write your message here</label>
          <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
          <button type='submit' className='btn dark-btn'>Submit now <img src={next} alt="" /></button>
        </form>
        <span>{result} </span>
      </div>
    </div>
  )
}
import './Contact.css';
export default Contact
