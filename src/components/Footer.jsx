import React from 'react';
import Text3DFlip from './Text3DFlip';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <Text3DFlip 
          className="footer-quote" 
          flipTextClassName="text-accent"
          rotateDirection="top"
        >
          “The best code is the code that makes the user forget they're using software.”
        </Text3DFlip>
      </div>
    </footer>
  );
};

export default Footer;
