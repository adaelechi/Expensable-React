
import Alerts from './assets/alerts.svg?react';
import Moon from './assets/moon.svg?react';
import Sun from './assets/sun.svg?react';
import './Header.css';

function Header(props) {

    
    return (
        <div className='header'>
            <nav className="navbar">
                <h2 className="primary-text">{ props.title }</h2>
                <Alerts className="alerts" />
                <div className="dark-light">
                    <div className="dark-mode">
                        <Moon className='moon' />
                    </div>
                    <div className="light-mode">
                        <Sun className='sun' />
                    </div>
                    <span className="slider"></span>
                </div>
            </nav>
        </div>
    );
}

export default Header;