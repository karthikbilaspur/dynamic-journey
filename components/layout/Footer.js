// components/layout/Footer.js
import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white-50 text-center py-3 fixed-bottom">
            <p>&copy; <span id="current-year">{new Date().getFullYear()}</span> Dynamic Journey</p>
        </footer>
    );
};

export default Footer;