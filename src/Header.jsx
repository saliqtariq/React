import React from 'react'
import './Header.css'

const Header = () => {
    return (
        <>
            <div className='nav'>
                <h1>Navbar</h1>
                <div className='nav-items'>
                    <a href='#'>Home</a>
                    <a href='#'>Service</a>
                    <a href='#'>About</a>
                    <a href='#'>Menu</a>
                </div>
            </div>
        </>
    )
}

export default Header
