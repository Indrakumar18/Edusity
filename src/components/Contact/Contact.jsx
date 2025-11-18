import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

function Contact() {

    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "1ed2afc5-1077-4a8c-9208-f91ed06e0b06");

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
    }
  };

    return (
        <div className='contact'>
            <div className='text'>
                <h3>Reach out to us <img src={msg_icon} alt="" /></h3>
                <p> Feel free to contact us if you have any queries and reach high in your future</p>
                <ul>
                    <li> <img src={mail_icon} alt='' />indrakumarks7007@gmail.com </li>
                    <li> <img src={phone_icon} alt='' />9019233235 </li>
                    <li> <img src={location_icon} alt='' />Bengalur,Karnataka </li>
                </ul>
            </div>
            <div className='data'>
                <form onSubmit={onSubmit}>
                    <label>Your Name</label>
                    <input type='text' name='name' placeholder='Enter your Name' required />
                    <label>Phone Number</label>
                    <input type='tel' name='Phone' placeholder='Enter your Number' required />
                    <label>Write your Message</label>
                    <textarea name='message' rows='6' placeholder='Enter your Message' required />
                    <button type='submit' className='butn'>Submit Now <img src={white_arrow}/></button>
                </form>
                <span>{result}</span>
            </div>
        </div>
    )
}
export default Contact