import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import about_icon from '../../assets/play-icon.png'

function About({setPlayState}) {
    return (
        <div className='about'>
            <div className='about-left'>
                <img src={about_img} alt='' className='about-img' />
                <img src={about_icon} alt='' className='about-icon' onClick={()=> {
                    setPlayState(true)
                }} />
            </div>
            <div className='about-right'>
                <h3>About University</h3>
                <h2>Nourshing Tomorrows Leaders Today</h2>
                <p>it starts with nurturing confidence, curiosity,
                    and compassion from an early age. By providing quality education, mentorship,
                    and opportunities for creativity and critical thinking, we empower children
                    and youth to discover their potential. Encouraging values like empathy, teamwork,
                    and responsibility helps them become not only successful individuals but also
                    responsible citizens. When we invest our time, knowledge, and care in the
                    of tomorrow, we are, in fact, building a brighter, stronger, and more sustainable
                    future for everyone.</p>
            </div>

        </div>
    )
}

export default About