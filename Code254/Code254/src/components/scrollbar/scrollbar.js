import React from 'react';
import './style.css';

const Scrollbar = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <ul className="smoothscroll">
            <li onClick={scrollToTop}>
                <i className="ti-arrow-up"></i>
            </li>
        </ul>
    );
};



export default Scrollbar;
