import React  from 'react'
import './Hero.css'
import arrow from '../../assets/dark-arrow.png'

function Hero(){
    return(
        <div className='hero container'>
            <div className='herotext'>
            <h1>We ensure better education for better world</h1>
            <p>Our cutting edge curiculum is desigend to empower students with knowledge,skills and experience needed to excel in the dynamic fikes of eductaioj</p>
            <button className='btn'>Explore More <img src={arrow} alt=''></img></button>
            </div>

        </div>
    )
}
export default Hero