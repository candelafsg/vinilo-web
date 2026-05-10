
import { useState } from "react";
import './header.css';

export const Header = () => {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };
    return ( 
        <>
        

        <header className="header">
            
            <div className="logo">LOGO</div>
            <nav className="header-nav">
                <h4 onClick={() => setIsOpen(!isOpen)} className="menu-header">{isOpen ? 'CLOSE' : 'MENU'}</h4>
                

            
            </nav>

            <nav className="header-nav-desktop"></nav>

        </header>


        {isOpen && (
            <div className="menu-overlay">
                <ul>
                    <li className="nav-item">Home</li>
                    <li className="nav-item">About</li>
                    <li className="nav-item">Contact</li>
                </ul>
            </div>
        )}
        
        </>
     );
}