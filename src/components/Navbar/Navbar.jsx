import React, { useEffect, useState } from "react";
import './Navbar.css'
import logo from "../../assets/logo.png"
import { Link } from "react-scroll";
import menu_icon from '../../assets/menu-icon.png'

function Navbar(){

    const [sticky , setSticky] = useState(false)

    useEffect(()=> {
        window.addEventListener('scroll',()=> {
            window.scrollY > 50 ? setSticky(true) : setSticky(false)
        })
    },[])

    const [menu , setmenu] = useState(false)

    const close=()=> {
        menu ? setmenu(false):setmenu(true)
    }
    return(
        <nav className={`container ${sticky ? 'dark-nav': ''}`}>
            <img src={logo} alt="" className="logo"/>
            <ul className={menu? "":"menu-btn"}>
                <li><Link to='hero container' smooth={true} offset={0} duration={500}>Home</Link></li>
                <li><Link to='Programs' smooth={true} offset={-130} duration={500}>Program</Link></li>
                <li><Link to='about' smooth={true} offset={-100} duration={500}>About Us</Link></li>
                <li><Link to='campus' smooth={true} offset={-200} duration={500}>Campus</Link></li>
                <li><Link to='testimonials' smooth={true} offset={-150} duration={500}>Testimonials</Link></li>
                <li><Link to='contact' smooth={true} offset={0} duration={500}className="btn">Contact US</Link></li>
            </ul>
            <img src={menu_icon} alt="" className="menu-icon" onClick={close}/>
        </nav>
    )
}

export default Navbar;